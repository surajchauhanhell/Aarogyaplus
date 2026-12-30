# AarogyaPlus Medical & General Store

A responsive React + TypeScript demonstration website for a fictional neighbourhood pharmacy in Ambernath, Maharashtra. It includes a local product catalogue and information pages. It does not place medicine orders, accept payments, collect prescriptions or send contact messages.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Useful scripts:

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Configuration

Edit [`src/config/store.ts`](src/config/store.ts) to replace the fictional business information. Keep `demoMode` enabled until the business, licensed premises, pharmacist, contact and grievance details are verified. The Pharmacy Information page includes a configuration gap checklist.

Product entries in [`src/data/products.ts`](src/data/products.ts) are illustrative data with sample prices and stock status. Verify the product label, manufacturer/importer, country of origin, storage instructions and warnings before publishing actual product details.

Language dictionaries are in [`src/locales/translations.ts`](src/locales/translations.ts). The selected language and saved product identifiers are the only data kept in local storage. The contact form validates entries in the browser and displays a demo confirmation; it does not transmit or persist the submitted details.

## Image credits

The homepage uses local copies of free Pexels photos for illustrative category photography. The photos are credited to their authors on Pexels:

- [First aid supplies on a blue surface](https://www.pexels.com/photo/a-set-of-first-aid-kit-tools-on-blue-surface-7722685/) by Tara Winstead.
- [Blood pressure monitor and stethoscope](https://www.pexels.com/photo/medical-instruments-blood-pressure-monitor-and-stethoscope-41834404/) by artmondday.
- [Medicine capsules on a marble surface](https://www.pexels.com/photo/medicines-on-the-table-3850735/) by ready made.

These are illustrative photos, not representations of the demo catalogue’s exact products. See the [Pexels license](https://www.pexels.com/license/) for the source terms.

## Production launch checklist

- Verify the legal business name, licensed premises address, current licences and applicable retention fee information.
- Verify pharmacist registration, qualification and working hours.
- Add monitored contact and grievance channels, a map URL, and only the social links that belong to the business.
- Replace demo catalogue entries with label-verified products and applicable MRP details.
- Review privacy, consumer, return, shipping, prescription and grievance policies with the owner and legal adviser.
- Implement and review a compliant backend before enabling any order, payment, prescription, delivery or complaint-processing workflow.
- Update canonical and Open Graph URLs for the production domain, remove the noindex setting and robots disallow rule, and populate `public/sitemap.xml` with verified production routes.
- Review all Marathi and Hindi translations, especially legal content, with a qualified human reviewer.

This repository is a front-end demonstration and does not establish regulatory or legal compliance for a real pharmacy.
