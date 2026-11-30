# Clever-Immo-Invest GmbH property presentation

Interactive German property presentation for Hirsauer Straße 150 and 152 in Pforzheim-Dillweißenstein.

## Source history

`original-presentation.html` preserves a complete client-side baseline recovered from the live presentation at https://deploy-xi-opal.vercel.app/ on 30 November 2026. Browser-injected overlays and already-rendered duplicate matrix rows were removed. This is a recovery of the published client code; earlier authoring files and historical commits were not available.

`index.html`, `styles.css`, `app.js` and `clever-immo.webp` contain the updated website. The initial repository commit preserves the old version; the following commit applies the customer revisions and responsive layout fixes. See `CHANGELOG.md` for the original-to-updated page mapping.

Two architecture photographs are visibly marked sample images. The enquiry drawer uses Max Mustermann / kontakt@clever-immo.example as an explicitly marked sample contact. Replace those details with actual authorised contact information before collecting enquiries. No form submissions are sent.

## Preview

Run `python -m http.server 3000` in this directory, then open http://localhost:3000/.

Run `npm run check` to validate JavaScript syntax.

## Deployment

Static website: no build command or framework required. Serve the repository root, or import this repository into Vercel with Framework Preset **Other**.

The current logo is `clever-immo-invest-logo.png`: a unified navy/gold property emblem and company wordmark on a transparent background. `clever-immo-invest-icon.svg` supplies the matching favicon. The header and closing section use the same logo asset.
