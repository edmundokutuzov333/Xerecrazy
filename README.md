# Xerecrazy Gaming Store

A Xerecrazy storefront for gaming PCs, components and peripherals, serving Maputo and Matola with procurement routes from South Africa.

## Store experience

- React 19, TypeScript, TanStack Start, Tailwind CSS v4 and Three.js.
- A procedural Three.js PC assembly that reveals components as a build is configured.
- A WebGL1 Fluted Glass background adapted from Paper Shaders under Apache-2.0.
- Existing product catalogue and PC-builder parts remain the store's source data.
- Responsive inventory, categories, manufacturer index, cart and persistent navigation.
- Server catalogue endpoint: GET /api/catalog.
- Server quote endpoint: POST /api/quote. It validates catalogue references and builder part IDs, recalculates values on the server, and returns an official WhatsApp handoff link.
- Quotes are indicative. The team confirms stock, physical compatibility, delivery and the final price before purchase.

## Quality checks

The GitHub Actions workflow runs Bun installation, tests, lint and the production build on changes to main.
