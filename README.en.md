# New View

[Русский](README.md)&emsp;English

<img src="docs/screenshot.jpg" width="100%" alt="New View learning project in the browser">

---

New View is an HTML Academy training project for the browser: browse cameras, compare their details, and try a shopping cart with discounts and sample orders. Kept in my portfolio as an example of my early web development work.

[![CI](https://github.com/murpiano/_camera/actions/workflows/check.yml/badge.svg)](https://github.com/murpiano/_camera/actions/workflows/check.yml)

[Demo](https://murpiano.github.io/_camera/)

[What you can do](#what-you-can-do)&emsp;[How it works](#how-it-works)&emsp;[Install](#install)&emsp;[Testing](#testing)&emsp;[Rough edges](#rough-edges)

## What you can do

- Filter cameras by price, category, type, and level; sort and page through the catalogue.
- Search by name, open product details, and browse similar cameras.
- Add cameras to the cart, change quantities, and apply a demonstration promo code.
- Submit a local review or sample order; the cart and reviews persist in the browser.

## How it works

### Learning background

This is my graduation project from the HTML Academy accelerator, [production JavaScript, stage 16](https://up.htmlacademy.ru/profession/react-js/15/production-javascript/16/accelerator). I built it from February to June 2025 in three graded iterations. The assignment supplied static HTML, CSS, assets, and a UI kit; I implemented the React components, TypeScript types, Redux store, routing, API layer, and tests. The iterations were graded without a pull-request review.

This portfolio copy retains the original assignment in `markup/`, with maintenance fixes and an independent demo. The demo builds from this repository's current `main` branch.

### Catalogue, cart, and reviews

React and TypeScript render the shop. Redux Toolkit manages cameras, orders, reviews, and modals; Axios connects the data layer. Filters, sorting, and pagination use URL parameters. Swiper powers the promotional and similar-item carousels. The local API adapter serves sample cameras with the supplied images, stores reviews and the latest sample order in browser storage, and accepts `camera10`, `camera15`, and `camera20` as demonstration discount codes.

The demonstration works without the training API. Its notice identifies the sample data. Add `?source=api` before the URL's `#` to use the original academy API instead; its availability is outside this project's control. Hash routes keep internal pages working when refreshed on GitHub Pages.

## Install

### For users

[Demo](https://murpiano.github.io/_camera/)

Open a camera or choose **Купить**, add it to the cart, and try `camera10` before submitting a sample order. The interface is in Russian. No account, payment, or real purchase is involved.

### For developers

Use Node.js 22 and npm. The existing React 18 and Vite toolchain is retained.

```bash
git clone https://github.com/murpiano/_camera.git
cd _camera
npm ci
npm start
```

Open `http://localhost:5173/_camera/`. To build and preview:

```bash
npm run build
npm run preview
```

The production output is `dist/`.

## Testing

```bash
npm run lint
npm test -- --run --threads false
npm run build
```

GitHub Actions runs lint, tests, and build for pull requests and publishes successful builds from `main` to GitHub Pages. After a successful publication it removes obsolete deployment records, keeping only the current demo.

The Vitest suite covers store actions, selectors, utilities, components, and the local demo adapter, including failed order requests. Browser checks cover catalogue loading, cart persistence, coupons, and sample order submission.

## Rough edges

- Camera descriptions, prices, reviews, and discounts are examples. Orders stay in this browser and are not sent to a shop.
- Informational navigation entries such as delivery and warranty remain layout placeholders that return to the catalogue.
- Saved demo data belongs to this browser and is lost when its site storage is cleared. Storage must be enabled to save changes.
- The original toolchain contains legacy dependencies. This is a learning project, not a production service.

---

<a href="https://github.com/murpiano"><img src="resources/murpiano-signature.gif" alt="Authored by murpiano" height="95"></a>
