# LKNZMZD TextLens · 1.2.0

A Manifest V3 extension for reading and editing a selected passage in Chrome’s side panel. It bundles English text tools and an eight-language phrasebook. Optional Chrome models run on the user’s device. No account, server, API key or remote code is required.

[Download the Chrome ZIP](https://github.com/lknzmzd/LKNZMZD-TEXTLENS/raw/refs/heads/main/downloads/TextLens-Chrome.zip) · [Download the interactive demo](https://github.com/lknzmzd/LKNZMZD-TEXTLENS/raw/refs/heads/main/downloads/TextLens-Demo.html) · [Checksums](downloads/SHA256SUMS) · [Privacy](PRIVACY.md)

[Cloudflare setup](docs/CLOUDFLARE.md) · [Cloudflare ZIP](https://github.com/lknzmzd/LKNZMZD-TEXTLENS/raw/refs/heads/main/downloads/TextLens-Cloudflare.zip) · [Chrome Web Store kit](https://github.com/lknzmzd/LKNZMZD-TEXTLENS/raw/refs/heads/main/downloads/TextLens-Store-Kit.zip) · [Submission checklist](store/README.md)

## New in 1.2.0

- Run five local tools on the homepage or try the full side panel alongside an article in the hosted demo. The site includes a download with installation instructions, a guide, a privacy policy, support and a link to [LKNZMZD](https://lknzmzd.xyz/).
- Translate 16 more complete phrases, including “Where can I buy a ticket?” and “Can we reschedule?”. Keep line breaks when translating several entries.
- Choose one of eight passage languages for local sentence ranking. The summary uses locale-aware segmentation, casing and a language-specific list of common words.
- Choose the passage language when requesting optional Chrome AI. Chrome checks support before starting. An unavailable model leaves any existing basic result on screen.
- Build validated store and Cloudflare packages with the extension and portable demo. The proposed public domain is `textlens.lknzmzd.com`. This repository does not establish a DNS record or publish the Chrome Web Store listing.

## Reading and editing

- Choose **Show changes** in Simplify or Correct to see removed and added words. Long rewrites are grouped to keep the panel responsive. **Copy** and **Save result as TXT** always export the clean result.
- Chain tools with **Use as input**. After two or more steps, **Undo last step** restores the previous input, tool, translation direction and summary length. **Restore original text** returns to the start.
- Search 100 offline expressions in English, German, Azerbaijani, Turkish, Spanish, French, Russian or Polish. Try “el yuku” to find “Əl yükü”. You can open a matching phrase in Translate to change its target.
- English rules preserve inline code and fenced code blocks. Manual mode stays paused across page reloads. A lost page connection clears the selection and in-memory undo steps.

## Try it in Chrome

1. Unzip the Chrome package and keep its folder in a permanent location. If you have the source package, build it first and use the generated `dist` folder.
2. Open `chrome://extensions` in desktop Chrome, enable **Developer mode**, choose **Load unpacked** and select the folder containing `manifest.json`.
3. Highlight text on a regular web page. Click TextLens in the Extensions menu or right-click the selection and choose **Open selection in TextLens**. Pin the extension for quicker access.
4. Choose a tool. Try **Copy** or **Use as input** to work on a second pass. **Restore original text** takes you back to your starting passage. The source page stays untouched.
5. The suggested shortcut is **Alt + Shift + L** on Windows and Linux or **Control + Shift + L** on macOS. Check `chrome://extensions/shortcuts` for conflicts.

TextLens requires desktop Chrome 116 or later for the panel. Use a current desktop Chrome release for built-in models. On a new site, click the icon again to grant temporary access. Select **Settings** to pause **Follow new selections** and use the refresh button to read the current selection manually.

The standalone `TextLens-Demo.html` includes the same panel and offline tools beside a sample article. Open it in your browser and select another sentence. It only sees its own article and the text you enter. Reset demo restores the initial passage and preferences.

## What each tool does

| Tool | Bundled behavior | Optional Chrome feature |
| --- | --- | --- |
| Translate | Matches complete phrases or sequences in 100 entries. German is the initial target. | Chrome Translator and automatic language detection for supported pairs. Choose a source manually if necessary. |
| Simplify | Replaces common formal English words and phrases with simpler alternatives. | Context-aware rewrite in a supported language. |
| Explain | Defines known terms and breaks down some English sentence patterns. Longer passages can get a key-sentence guide. | Free-form explanation and examples. |
| Correct | Suggests changes for common English typos, duplicate words, punctuation and simple agreement errors. | Broader proofreading. |
| Summarize | Selects key sentences in their original order. Short or single-sentence passages may stay the same. | Condensed summary in a supported language. |

The phrasebook includes English, German, Azerbaijani, Turkish, Spanish, French, Russian and Polish. It uses exact normalized entries. Some expressions have multiple meanings. The first matching entry wins. Open **Help → Browse offline phrases** to search and preview pairs in all eight languages. Search tolerates missing accents. Translation requires a complete matching phrase.

For other passages choose **Translate to…**. Chrome checks the requested pair and may download a language pack. The language menu also lists candidate languages that Chrome may decline. For other tools choose **Try with Chrome AI**, choose the text language and confirm before downloading or using the optional model. This button appears only if Chrome exposes its Prompt API. A detected API can still be unavailable for a particular device, browser policy or language. Downloads require connectivity and can be large. Cancel stops the pending operation and ignores late results. Chrome controls model downloads and caching.

Review suggestions for meaning, names and numbers before reuse. The English rules lack context and can miss or introduce errors. A glossary entry can have a different meaning in context. AI answers can also be wrong.

## Privacy and limits

- No persistent text history, analytics or remote backend. Up to ten input snapshots stay in memory while you chain results. New input, Clear, a tab change or a page disconnect discards the snapshots. TextLens stores only the follow setting and the target language in local extension storage. The standalone demo keeps these preferences in memory.
- Only a selection from the active page’s top document is read. Standard fields, editable regions and embedded frames are skipped. The listener detaches on port disconnect. Switching tabs or loading a page clears the input. Restricted browser pages can use manual paste.
- Processing accepts up to 12,000 UTF-16 code units. A longer selection is rejected without sending it to the panel. A model may have a smaller limit.
- Results are inserted as plain text. Page content is untrusted. Models have no tools or ability to change a page. Only the Copy action writes the result to the clipboard.
- Chrome manages its own downloads and browser behavior. Avoid selecting sensitive material or entering it in the demo.

| Permission | Purpose |
| --- | --- |
| activeTab | Temporary access after a toolbar click, keyboard command or context menu action |
| scripting | Install a bundled selection listener in the active top document |
| sidePanel | Show the tools next to the original page |
| contextMenus | Open from the selection’s context menu |
| storage | Save only the two preferences |

There are no persistent host permissions. Extension pages have a content security policy blocking outbound connections and remote scripts.

## Build and test

Use Node.js 24 LTS and npm. The project uses TypeScript, React, Vite, esbuild, Vitest and Playwright.

```sh
npm ci
npx playwright install chromium
npm run release
```

- `npm run dev` starts the sample reader with Vite.
- `npm test` runs offline logic and mocked Chrome-model tests.
- `npm run build` type-checks, creates icons, builds the unpacked extension in `dist/` and writes the portable demo to `preview/`.
- `npm run build:site` packages the extension and creates a static website in `site-dist/`. See [Cloudflare deployment and hub integration](docs/CLOUDFLARE.md).
- `npm run test:browser` requires the output of `npm run build:site`. It exercises the website, the built demo, the production worker/listener/panel against a simulated Chrome API, and a separate installation smoke test in full Chromium. Use `CHROMIUM_PATH` to choose an existing browser. For an extension-less headless shell only, set `TEXTLENS_HEADLESS_SHELL=1` to skip the installation test.
- `npm run check` runs the unit tests, build and browser tests in order. The included GitHub Actions workflow uses full Chromium.

Run `npm run release` to run the full suite, validate the store assets, and create the Chrome ZIP, portable demo, Pages ZIP, store kit and SHA-256 checksums in `downloads/`. Use `npm run store:assets` after a build if the panel or brand changes. Review generated screenshots before release. For a Chrome-only build use `npm run package`. The ZIP contains `manifest.json` at the root. The demo and source files do not belong in that archive. The source package has no published store ID or signing keys.

## Desktop acceptance checks

- Load the unpacked extension. Check toolbar, keyboard and context-menu entry points on an HTTP or HTTPS article. Confirm no tab is opened.
- Select different passages, pause following, refresh manually and try a field. Verify that switching sites clears the previous result. Test an unsupported page by pasting text.
- Try “Good morning!” with Azerbaijani as target. Then try an unfamiliar sentence with a supported Chrome pair and confirm a language pack works.
- On a compatible device, run an optional Chrome AI rewrite. Verify that cancelling or switching tools drops the pending answer. Test clipboard access in the active side panel.
- Reopen the panel. Confirm that settings persist and pasted text is absent.

## Project map

`src/worker.ts` handles entry points. `src/connect.ts`, `src/listener.ts` and `src/shared.ts` handle document access. `src/PanelView.tsx` contains the shared UI. `src/core/` contains the offline engine, phrasebook and optional Chrome adapters. `src/demo.tsx` and `src/Landscape.tsx` are confined to the demo. Bundled third-party license notices are in `NOTICES.txt`.

See the Chrome documentation for [side panels](https://developer.chrome.com/docs/extensions/reference/api/sidePanel), [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab), [translation](https://developer.chrome.com/docs/ai/translator-api), [language detection](https://developer.chrome.com/docs/ai/language-detection) and the [Prompt API](https://developer.chrome.com/docs/ai/prompt-api).
