const repo = 'https://github.com/lknzmzd/LKNZMZD-TEXTLENS'
const hub = 'https://lknzmzd.xyz/'
const chrome = '<span class="chrome" aria-hidden="true"></span>'
const download =
  '<a class="btn primary" href="/downloads/TextLens-Chrome.zip" data-zip download>' +
  chrome +
  ' Download for Chrome</a>'
const install = `<ol>
<li>Download the Chrome ZIP, extract it, and keep the extracted folder on your computer.</li>
<li>Open <code>chrome://extensions</code> in desktop Chrome. Turn on <strong>Developer mode</strong>.</li>
<li>Choose <strong>Load unpacked</strong> and select the extracted folder containing <code>manifest.json</code>.</li>
<li>On an ordinary webpage, highlight a sentence and click the TextLens toolbar icon. Pin it from the Extensions menu for quicker access.</li>
</ol>`
const guide = `<h1>Setup guide</h1>
<p>TextLens runs in the side panel of desktop Chrome 116 or later. This build installs manually from a ZIP while Chrome Web Store publication is pending.</p>
${download}
<h2 id="install">Install the extension</h2>${install}
<h2>Read alongside a page</h2><p>Press <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> on Windows or Linux, or <kbd>Control</kbd> + <kbd>Shift</kbd> + <kbd>L</kbd> on macOS. You can also right-click a selection and choose <strong>Open selection in TextLens</strong>.</p>
<p>Select another passage to replace your input. Turn off <strong>Follow new selections</strong> in Settings to use the refresh button instead. Click the extension again on a new site. For editable fields, embedded frames or restricted pages, paste up to 12,000 characters yourself.</p>
<h2>Choose a tool</h2>
<dl><dt>Translate</dt><dd>Try “Where can I buy a ticket?” and choose German. Search the offline phrasebook for 100 complete expressions in English, German, Azerbaijani, Turkish, Spanish, French, Russian and Polish. Every phrase must match. Chrome Translator can handle other passages on supported devices.</dd>
<dt>Simplify</dt><dd>Replace formal English expressions with familiar words. Try “We require additional information.”</dd>
<dt>Explain</dt><dd>Look up an English glossary term such as “transpiration” or unpack the reasoning in a sentence.</dd>
<dt>Correct</dt><dd>Check common English spelling, spacing and agreement mistakes. Use <strong>Show changes</strong> to review edits.</dd>
<dt>Summarize</dt><dd>Set the passage language and choose one sentence or several key sentences. Offline summaries keep the original words and sentence order.</dd></dl>
<h2>Review and save</h2><p>Use <strong>Copy</strong> or the download icon to save clean text. Choose <strong>Use as input</strong> to try a second tool. Undo recent steps or restore your original selection before changing tabs.</p>
<h2>Optional on-device AI</h2><p>Where Chrome offers it, select <strong>Try with Chrome AI</strong>, choose the language of your passage and confirm. Language and hardware support vary. Chrome may download a model or language pack. A failed request leaves any available offline result in place. Check suggestions against the source before using them.</p>
<h2>Update or remove</h2><p>To update a manual install, replace the contents of the same extracted folder with the new files, then use Reload on <code>chrome://extensions</code>. Choose Remove there to uninstall.</p>
<p><a href="/demo/">Practice in the sample article</a> · <a href="/support/">Get help</a></p>`
const support = `<h1>Support</h1><p>Start here if the panel, translation or download behaves differently than expected.</p>
<h2>The page selection is missing</h2><p>Click the toolbar icon again on the current page. Check <strong>Follow new selections</strong> in Settings. TextLens skips forms and frames. You can paste text into the panel on restricted pages.</p>
<h2>The shortcut does nothing</h2><p>Visit <code>chrome://extensions/shortcuts</code> and check for a conflicting assignment. The toolbar icon and selection menu also open TextLens.</p>
<h2>The ZIP will not install</h2><p>Extract it first. In Developer mode, select the folder containing the manifest. Managed browsers may restrict manual installs. <a href="/guide/#install">Review installation steps</a>.</p>
<h2>Translation or AI is unavailable</h2><p>Choose the source language yourself for short selections. Open Help and browse the offline phrases. If Chrome needs a download, check your connection and free space. Available models depend on your device, language and browser policy. The English rules and key sentence tools work without models.</p>
<h2>Report an issue</h2><p>Include your browser and TextLens versions, operating system, tool and steps to reproduce the issue. GitHub issues are public. Use invented text and remove account details, personal information and private links.</p>
<a class="btn primary" href="${repo}/issues/new">Open a GitHub issue</a> <p><a href="${repo}/issues">Browse existing issues</a></p>`
const privacy = `<h1>Privacy policy</h1><p>Effective December 20, 2026 · LKNZMZD TextLens</p>
<h2>Selected text</h2><p>TextLens processes passages and results on your device. It sends no selected or pasted text to LKNZMZD or an external AI service. The extension includes no analytics, advertising or remote code. No account is required.</p>
<p>After you invoke TextLens, its selection reader uses the active page’s main document. It skips standard editable fields and embedded frames. Turn off <strong>Follow new selections</strong> to read selections manually. Avoid entering sensitive information.</p>
<h2>Storage and deletion</h2><p>The extension saves only your translation target and selection-following setting in Chrome’s local extension storage. Removing the extension removes those settings. Text, results and up to ten undo snapshots stay in memory while you work. Clear the input or close the panel to discard them. Switching tabs or disconnecting from the page also clears the passage and its history.</p>
<p>Copy writes to the system clipboard. Export creates a TXT file on your device. Clear these separately, including any external backups or clipboard history.</p>
<h2>Permissions</h2><p>TextLens uses <code>activeTab</code> for temporary access, <code>scripting</code> for the selection reader, <code>sidePanel</code> to display results, <code>contextMenus</code> for the selection shortcut and <code>storage</code> for settings. It has no persistent host permissions.</p>
<h2>Chrome models</h2><p>When you request an optional tool, Chrome checks support and may download models or language packs. Chrome manages those downloads and runs the model on the device.</p>
<h2>Website and demos</h2><p>This site serves static files. Its hosting provider handles normal web requests, including IP addresses, requested paths and browser information. The demos process text locally and keep preferences in memory. The site has no analytics or tracking scripts. External links, including GitHub and the LKNZMZD hub, have their own privacy practices.</p>
<h2>Contact</h2><p>Use <a href="${repo}/issues">TextLens support on GitHub</a> for questions about this policy. Please leave private information out of public reports.</p>`
const home = `<section class="hero">
<div class="intro"><h1>Select text. <em>Read clearly.</em></h1>
<p>Translate, simplify, explain, correct, or summarize selected text in Chrome’s side panel without leaving the page.</p>
<div class="actions">${download}<a href="/demo/" class="btn secondary"><span class="play" aria-hidden="true"></span>Try live demo</a></div>
<p class="fine">Free for desktop Chrome <span>·</span> <a href="/guide/#install">Installation guide</a></p>
</div></section>
<section class="example" id="tools" aria-label="Interactive text tools"><div id="playground"><noscript>Enable JavaScript to try the interactive tools.</noscript></div></section>
<section class="steps" id="how"><h2>How it works</h2>
<div class="three"><div><h3>Highlight a passage</h3><p>Select text on a webpage. Right-click and choose <strong>Open selection in TextLens</strong>.</p></div>
<div><h3>Choose a tool</h3><p>Try any of the five tools beside your page. Review suggested edits without changing the original.</p></div>
<div><h3>Keep what you need</h3><p>Copy a result, save a text file, or use the result as input for another tool.</p></div></div>
<a class="btn secondary" href="/guide/">Read the setup guide</a></section>`
const logo =
  '<a class="logo" href="/"><img src="/icon.svg" width="36" height="36" alt="">TextLens</a>'
const pages = {
  '': ['TextLens by LKNZMZD | Reading tools for Chrome', home],
  guide: ['Setup guide', guide],
  privacy: ['Privacy policy', privacy],
  support: ['Support', support],
  404: ['Page unavailable', '<h1>Page unavailable</h1><p><a href="/">Return to TextLens</a></p>'],
}
export function render(version) {
  return Object.entries(pages).map(([key, [title, body]]) => {
    const nav = [
      ['/demo/', 'Live demo'],
      ['/#how', 'How it works'],
      ['/guide/', 'Guide'],
      ['/privacy/', 'Privacy'],
      ['/support/', 'Support'],
    ]
    return [
      key === '404' ? '404.html' : (key ? key + '/' : '') + 'index.html',
      `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}${key ? ' | TextLens' : ''}</title>
<meta name="description" content="Use five reading tools in Chrome’s side panel. Try the TextLens demo, download the extension or get help with setup.">
<link rel="icon" href="/icon.svg"><link rel="stylesheet" href="/style.css">
${key ? '' : '<link rel="preload" href="/alpine.webp" as="image"><script defer src="/try.js"></script>'}
<script defer src="/nav.js"></script></head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="bar">${logo}<nav id="nav" aria-label="Main">${nav.map(([url, label]) => `<a href="${url}"${url === '/' + key + '/' ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
<a class="hub" href="${hub}"><span class="tiles" aria-hidden="true"></span>LKNZMZD</a>
<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span></button>
</div></header>
<main id="main" class="${key ? 'document' : 'home'}">${body}</main>
<footer><div>${logo}<small>v${version}</small><a href="${repo}">GitHub</a><a href="/privacy/">Privacy</a><a href="/support/">Support</a><a href="${hub}">LKNZMZD</a></div></footer>
<dialog id="download"><form method="dialog"><button class="close" aria-label="Close">×</button></form><h2>Install TextLens</h2>${install}<a href="/guide/">Full setup guide</a></dialog>
</body></html>`,
    ]
  })
}
