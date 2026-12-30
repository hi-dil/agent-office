# Controls

Back to the [README](../README.md).

| Key | Action |
| --- | --- |
| W A S D / arrows | Walk (hold Shift to run); on the ladder, W and S climb; in a car, W is the gas, S brakes and reverses, A and D steer |
| Space | Jump (you can land on desks, couches and the cars in the garage); in a car, brake |
| Mouse drag / wheel | Orbit / zoom the camera |
| E | Interact: hire a worker, open its terminal, read a board, take an issue's note off the board, prompt a board agent, call a meeting in the meeting room, draw on the whiteboard, read the docs at the bookshelf, watch the TV, sit down (or get up), ride the elevator, climb the ladder (or get off it), slide down a fire pole, grab a coffee, take a smoke break, tee off at the golf tee, pet the dog, pick up the basketball (then hold E and let go to shoot), order a drink at the rooftop bar, blow the DJ's air horn, step up to the dart board or the axe lane on the roof (then hold Space and let go to throw), get into one of the cars in the garage (behind the wheel, or beside whoever's driving) or out of it, knock through the north wall past the gong for 2 more desks (at the **🚧 Room to grow** sign). In the [castle](maps.md#the-castle): sit on the throne, where E is for whoever's first in line (or the Hand of the King, with nobody waiting), and speak to the Hand to send out a new worker. On the [space station](maps.md#the-space-station) it's the captain's chair and the First Officer |
| K | On the castle's throne (or in the station's captain's chair): speak to the Hand of the King (the First Officer), to send out a new worker |
| P | Prompt: give a task to a new worker, or to the one at this desk |
| C | Changes: the files the worker at this desk changed and their diff; commit, discard or open a PR |
| B | Open a shared shell at an empty desk |
| R | Resume a sleeping worker (or restart a shell) |
| X | Send a worker home (frees the desk; a worker with its own worktree asks what to do with it). In the [castle](maps.md#the-castle), the Kingsguard takes it down to the dungeon; on the [space station](maps.md#the-space-station), Security puts it out of the airlock |
| L | Hang a big sign over the desk you face (*Operations*, *Code cleanup*), in one of seven colors; again to change it or take it down |
| O | Open a pull request for a worker on its own branch, or see the one it has (a worker across several projects gets one in each) |
| N | Go to the worker that has waited longest on someone; again for the next one |
| F | Hang a picture from the web on a wall (scroll to size it, click to hang it) |
| Q | Put back the issue card you're carrying, or drop the basketball |
| H | These controls; in a car, honk the horn |
| T / Enter | Chat |
| G / 1–6 | Emote: hold G for the wheel (point and let go) or press 1–6 to wave, give a thumbs up, clap, dance, point or facepalm; everyone on your floor sees it |
| / | Search the chat and every terminal on your floor |
| Ctrl + K (⌘K on a Mac) | Command palette: find a worker, issue, PR, service, board, teammate or action; Enter opens it, Shift+Enter walks you there first |
| V | Join voice; in voice, hold to talk (you're muted when you let go) |
| M | Mute / unmute in voice |
| Ctrl + Space | Dictate, in a worker's terminal or a prompt box: hold it and talk, and what you said is typed in when you let go. A quick tap leaves it listening until the next tap. The **🎤** does the same |
| Tab | The ☰ menu: every window, and what shows on screen |
| Esc | Send Escape to the focused terminal; close other windows |
| Ctrl + ] | Hide the terminal and get back to looking around; the worker keeps running |
| Ctrl + [ | Send Esc to a terminal instead, to close a menu like Claude's `/skills` or interrupt Claude. **⎋ Esc** in the terminal's header does the same |

You can also click a nearby desk to interact with it, or click a worker in the Workers panel (**🤖 Workers**, top right) to open its terminal.

On a phone, use the 2D view at `/lite` instead: a terminal there has a row of keys under it (**1** **2** **3**, the arrows, Enter, Tab, Esc, Ctrl+C) and a box to send a prompt. Swipe down inside the terminal to read earlier output, or swipe up to return toward the latest output. Swipes also scroll full-screen tools that support mouse-wheel input; scrolling leaves the phone keyboard closed, while tapping still lets you type. Touch scrolling works in the 3D office’s terminals too. See [Features](features.md).

## In a terminal

To copy shell, Claude Code, Codex or other CLI output, drag across the text and click **Copy** in the terminal header, or press **⌘C** on Mac / **Ctrl+Shift+C** on Windows and Linux. If the CLI captures the mouse, hold **Option** while dragging on Mac, or **Shift** on Windows and Linux. **Ctrl+C** copies when text is selected; without a selection it still interrupts the running program. The Copy button is enabled once text is selected. When Claude Code (or another CLI that sends OSC 52) copies its own selection, the office puts that text on your browser’s clipboard too, so copying works when the office runs on another machine. This applies only to the viewer who just clicked or typed in that terminal, and needs an HTTPS office.

Terminal URLs open through normal browser links, with Cmd/Ctrl/Shift-click modifiers preserved. Your browser decides whether to use a tab or a window; installed app windows may open links in a separate browser window.

Paste files into the terminal with Cmd+V / Ctrl+V or the browser’s Paste action, or choose **📎 Attach files** for one or more files of any type (25 MB per file). Drag-and-drop still works. File paths are escaped and inserted without pressing Enter; add instructions before sending. Plain text pastes with the same keys. On Windows and Linux, Ctrl+V always pastes from your own computer’s clipboard and is not sent to the program as `^V`. Use Ctrl+V rather than Ctrl+Shift+V for pictures: browsers paste only text with Ctrl+Shift+V.

In `/lite`, pasting files into the reply box or choosing **Attach files** keeps the paths in your draft until you tap **Send**. If your phone does not offer file paste, use **Attach files** to open its file picker. Files stay on the office machine in the worker’s private drop folder and are removed when that worker is removed.

The prompt edits the way it does in your own terminal (iTerm2's *Natural Text Editing*, or VS Code's), in Claude Code, Codex, OpenCode and a shell alike:

| Key | Action |
| --- | --- |
| Shift + Enter | A new line in an agent's prompt, without sending it (in a shell it runs the line, like Enter) |
| Ctrl + Space | Dictate: hold it and talk, and what you said is typed in at the cursor when you let go (see [Features](features.md)). **🎤 Dictate** in the terminal's header does the same |
| Ctrl + ⌫ / ⌥ + ⌫ | Delete the word before the cursor |
| ⌘ + ⌫ | Delete to the start of the line (Mac) |
| ⌘ + ⌦ | Delete to the end of the line (Mac) |
| ⌘ + ← / → | Jump to the start / end of the line (Mac) |

## From SSH or your own terminal

For a plain project shell in the office, press **B** at an empty desk. Shells and agent terminals can also be accessed from a terminal on the office machine:

```bash
agent-office terminals
agent-office attach <worker-id>
```

In a source checkout, use `node bin/agent-office.js terminals` and `node bin/agent-office.js attach <worker-id>` after building. SSH into the host first (`ssh ozt@macmini-one` for this installation); allocate a terminal with `ssh -t` when running an attach command directly.

`terminals` lists every project's agents and shells without waking workers or clearing alerts. Use `--floor <project-name-or-id>` to filter, or `--json` for scripts. `attach` takes a worker ID or a unique worker name and opens the **same live session** as the browser. It does not launch another Codex/Claude conversation or resume a stopped worker.

The command asks for the office password without echoing it. Use `--name <account>` for an account password, or `AGENT_OFFICE_PASSWORD` for automation. Credentials are not stored. For another host, supply `--url https://your-office-address` (or `AGENT_OFFICE_URL`); the default is `http://127.0.0.1:4600`. Use HTTPS when connecting remotely, or SSH in and use localhost.

**Ctrl+]** detaches and leaves the worker running. **Ctrl+C** goes to the worker, just as it does in the browser. Typing and resizing affect the shared terminal, so coordinate with anyone else using it. A dropped connection restores your local terminal; run `attach` again to reconnect. The office server must be running and updated to a version with `/api/terminals` support.
