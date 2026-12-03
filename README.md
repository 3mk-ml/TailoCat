# TailoCat — E-commerce Project

**Abdullah Mofadl · LLM4Yemen · Track B · IT**

[Live store](https://tailocat.com/) · [Project documentation](docs/project.md) · [GitHub profile](https://github.com/3mk-ml)

[Arabic video script — 2:50](docs/recording-script.txt) · [Recording guide](docs/recording-guide.html)

![TailoCat storefront](assets/store.png)

TailoCat is a real Salla-based store for cat food and supplies. This showcase covers the full project: store creation, storefront design, catalog and offers, shopping journey, ongoing management, customer assistance, and further automation.

## Project scope

- Arabic storefront with categories, product pages, offers, bundles, FAQs and contact channels.
- Product review and cart journey supplied by the Salla commerce platform.
- Abdullah's work creating, operating and developing the store and its additions.
- An Arabic AI assistant using **RAG (Retrieval-Augmented Generation)**, as confirmed by Abdullah.
- A separate Salla application to automate WhatsApp offers, **under development**.

RAG retrieves relevant information from connected knowledge sources and uses it when generating an answer. The private implementation, model provider, database and indexing method were not inspected. No specific provider or vector database is claimed.

## Verification

On 3 December 2026, the public storefront and product page loaded, and one product was successfully added to the cart. The assistant returned a fallback/basic-mode suggestion based on a previous catalog snapshot. This does not verify successful operation of its primary RAG path. Internal management operations, payments and WhatsApp sending were not tested. See [the evidence and limits](docs/project.md).

## Video

The presentation recording has not yet been supplied. After uploading the real recording to YouTube, set `youtubeId` in `config.js` to the video's 11-character ID. The page embeds it in the full-project demo section. Until then, it shows a genuine cart screenshot and a live-store link.

## Publish on GitHub Pages

This package contains only the public showcase; the store backend and credentials are not required.

1. This showcase is uploaded to [3mk-ml/TailoCat](https://github.com/3mk-ml/TailoCat).
2. Upload this folder's contents to its root, including `index.html`.
3. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, your default branch and **/(root)**.
4. Use the actual published URL GitHub reports.
5. Add the repository URL to `repositoryUrl` and the real video ID to `youtubeId` in `config.js`.

No build or npm installation is needed. Open `index.html` locally, or preview using `python -m http.server 8765` from this folder.

## Files

- `index.html`, `style.css`, `app.js`: full-project Arabic showcase.
- `config.js`: public video and repository settings.
- `assets/`: real store, assistant and cart screenshots from 3 December 2026.
- `docs/project.md` and `docs/project.html`: project documentation.

The separate recording script targets 2 minutes 50 seconds. It covers storefront and categories, product and cart, offers and customer support, then the RAG assistant as one component of the project. WhatsApp automation remains explicitly under development.

No sales uplift, measured time savings or completed automation is claimed.
