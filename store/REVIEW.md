# Chrome Web Store review notes

## Single purpose

Help the reader understand and revise selected or pasted text in the Chrome side panel. All five actions operate on that same passage.

## Permission explanations

| Permission | Explanation for reviewers |
| --- | --- |
| activeTab | Grants temporary access to the page where the user invokes the extension. |
| scripting | Injects only the packaged selection listener in the active top document after an invocation. |
| sidePanel | Displays the source, processing tools and results beside the current webpage. |
| contextMenus | Adds Open selection in TextLens for selected webpage text. |
| storage | Remembers the target language and whether to follow new selections in local Chrome storage. |

There are no persistent host permissions. The extension bundles all executable code. There is no remote code, developer server or API key. Chrome manages optional on-device models. An external support link opens only when requested.

## Privacy and data practices for publisher review

The extension handles website content locally. A selection or pasted passage may contain personal information. The extension does not send that text, results, browsing history or identifiers to the developer, advertisers or third parties. There is no sale, tracking, behavioral advertising or unrelated use. The listener skips standard editable fields and embedded frames. Closing the panel discards the in-memory undo history. Copy and TXT export create user-controlled copies outside the panel.

Review the current dashboard questions against the packaged behavior and privacy policy. Distinguish temporary on-device access from transmission off the device. Recheck the disclosures if adding telemetry, cloud processing or extra permissions.

## Reviewer test instructions

No login, subscription or test credentials are needed. Use desktop Chrome 116 or later.

1. Open a normal HTTPS article. Highlight a sentence, right-click and choose **Open selection in TextLens**. The panel should show the selection. Highlight another sentence to replace it.
2. Paste “We utilize additional tools.” and choose Simplify. Expect “We use extra tools.” Try Show changes, Use as input and Restore original text.
3. Choose Translate, paste “Where can I buy a ticket?” and set German as the target. Expect “Wo kann ich eine Fahrkarte kaufen?” without a model.
4. Choose Correct and paste “teh team will recieve it tomorow”. Copy or export the result. Explain “photosynthesis” and summarize a paragraph of several sentences.
5. Turn off Follow new selections. Change the highlighted passage and confirm the panel waits for manual refresh. Switch tabs to check clearing.
6. On supported devices optionally try Chrome AI. Choose the passage language and confirm. If Chrome cannot load the model, the available local result remains visible.
