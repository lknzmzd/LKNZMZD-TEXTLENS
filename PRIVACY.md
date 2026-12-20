# TextLens privacy

Version 1.2.0 · December 20, 2026

TextLens processes selected or pasted text on the device. It has no account, analytics, advertising, tracking library or application server. It ships its interface, fonts, rules and phrasebook inside the extension. Its extension pages block outbound connections.

## Text and settings

TextLens uses the active page's main document after you invoke the toolbar action, context menu or shortcut. While **Follow new selections** is active, highlighting more text in that document replaces the input. Turn it off to use **Read current selection** manually. The selection listener skips standard editable fields and embedded frames. Use discretion on sensitive pages.

Only the target language and selection-following preference are saved in Chrome's local extension storage. The standalone demo keeps these settings in memory. Pasted or selected text, results and undo snapshots are held in memory. When you chain tools, TextLens retains your original input and up to nine more recent inputs for undo. Editing or clearing the input, replacing it with a new selection, switching tabs or losing the document connection clears the undo stack.

**Copy** writes the clean result to the operating system clipboard. **Save result as TXT** creates a local text download. Clipboard history, downloaded files, browser download history and backups are controlled by your device. Clearing TextLens does not erase these external copies.

## Optional browser models

Chrome can check availability and download model files or language packs when you explicitly run an optional tool. TextLens uses the browser's local model interfaces. Your browser manages the model files, its own connections and device eligibility. Check generated output for accuracy before using it.

## Permissions

| Permission | Purpose |
| --- | --- |
| activeTab | Temporary access to the page you choose |
| scripting | Run the bundled selection reader in the top-level document |
| contextMenus | Open the panel from the selected passage |
| sidePanel | Display tools beside the page |
| storage | Remember the two local preferences |

TextLens has no permanent host permissions. Removing the extension removes its local extension settings.

For support, use the [project issues page](https://github.com/lknzmzd/LKNZMZD-TEXTLENS/issues). Replace private passages with invented examples before sharing a report.


## Website and interactive demo

The static website and sample reader run the text tools in the browser. Text entered into the examples stays on the device. Demo settings are kept in memory. Loading the site or downloading a file involves ordinary web requests to the hosting provider, which can include your IP address, requested path and browser information. The website contains no analytics scripts or tracking pixels. External links to GitHub and the LKNZMZD hub open sites with their own privacy practices.
