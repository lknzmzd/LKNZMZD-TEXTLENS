# TextLens submission kit

This is a preparation kit. The publisher still needs to submit the extension in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).

1. Run the tests and verify a manual install. In the downloaded kit use **TextLens-Chrome.zip** as the upload. In the repository this file is under **downloads/**. The larger store kit also contains copy and graphics and is unsuitable for upload as the extension.
2. Copy the English content from LISTING.md. Check the contact information in the developer account. Use only working public URLs and verify site ownership if required.
3. Use the icon and screenshots under **assets/**. The five 1280 × 800 captures show the actual shared panel in the bundled demo with an illustrative article. The compact and marquee promotional images are separate from screenshots.
4. Complete privacy and permissions using REVIEW.md and PRIVACY.md. The publisher must verify the dashboard responses, distribution settings and certifications before submission.
5. After approval, use the actual assigned listing URL on the website. Retest the installation path after changing the page.

Use `npm run build` then `npm run store:assets` to refresh images after UI changes with Playwright Chromium installed. Review the images before committing them. The automated release validates dimensions and packages the checked-in artwork.

[Listing fields](https://developer.chrome.com/docs/webstore/cws-dashboard-listing) · [Image guidelines](https://developer.chrome.com/docs/webstore/images) · [Publishing](https://developer.chrome.com/docs/webstore/publish/)
