// A real Ctrl+V with a real clipboard, as pressed on Windows and Linux; terminal-files-browser.mjs fires paste events itself.
// Run with node tests/terminal-paste-key-browser.mjs; CHROME_PATH overrides Chrome's location.
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const origin = 'http://127.0.0.1:5198';
const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5198', '--strictPort'], { stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch(`${origin}/login.html`)).ok) break; } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.equal(vite.exitCode, null);
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  for (const platform of ['Win32', 'Linux x86_64']) {
    const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    await context.addInitScript(value => Object.defineProperty(navigator, 'platform', { get: () => value }), platform);
    const page = await context.newPage();
    await page.route('**/paste-key-harness', route => route.fulfill({ contentType: 'text/html', body: `
      <link rel="stylesheet" href="/style.css"><div id="modal-root"></div><div id="toasts"></div>
      <script type="module">
        import {openTerminal,routeTerminalMessage} from '/ui/terminal.ts';
        import {store} from '/state/index.ts';
        store.floor='test';
        store.workers.set('w',{id:'w',kind:'shell',name:'Paste key',color:'#abcdef',status:'idle',viewers:[],viewerIds:[],cols:80,rows:24});
        window.messages=[];
        openTerminal({send:m=>window.messages.push(m)},'w');
        routeTerminalMessage({t:'term.snapshot',workerId:'w',data:'Ready to paste',cols:80,rows:24});
      </script>` }));
    const uploads = [];
    await page.route('**/api/term/drop?**', route => {
      uploads.push(route.request().headers()['content-type']);
      return route.fulfill({ json: { path: '/tmp/drops/image.png' } });
    });
    const typed = () => page.evaluate(() => window.messages.filter(m => m.t === 'term.input').map(m => m.data).join(''));
    const pressPaste = async keys => {
      await page.evaluate(() => { window.messages = []; });
      await page.locator('.xterm-helper-textarea').focus();
      await page.keyboard.press(keys);
      await page.waitForTimeout(500);
      return typed();
    };
    await page.goto(`${origin}/paste-key-harness`);
    await page.waitForFunction(() => document.querySelector('.xterm-rows')?.textContent.includes('Ready to paste'));

    await page.evaluate(async () => {
      const canvas = Object.assign(document.createElement('canvas'), { width: 8, height: 8 });
      canvas.getContext('2d').fillRect(0, 0, 8, 8);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    });
    assert.equal(await pressPaste('Control+v'), '/tmp/drops/image.png ', `${platform}: Ctrl+V types the picture's path, not ^V`);
    assert.deepEqual(uploads, ['image/png'], `${platform}: the picture uploads once`);
    if (process.env.PROBE) console.log(platform, 'Ctrl+Shift+V image:', JSON.stringify(await pressPaste('Control+Shift+v')), uploads);

    uploads.length = 0;
    await page.evaluate(() => navigator.clipboard.writeText('ordinary text'));
    for (const keys of ['Control+v', 'Control+Shift+v']) assert.equal(await pressPaste(keys), 'ordinary text', `${platform}: ${keys} pastes text once`);
    assert.deepEqual(uploads, []);
    await context.close();
  }
  console.log('Ctrl+V pastes pictures and text on Windows and Linux.');
} finally { await browser?.close(); vite.kill('SIGTERM'); }
