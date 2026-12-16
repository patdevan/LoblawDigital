# Product listing page

A mock e-commerce product listing built with Next.js, React, TypeScript, Tailwind CSS, and the [Fake Store API](https://fakestoreapi.com/).

## Setup

Use Node.js 22.23.x or Node.js 24.11 or later, and npm. An internet connection is required to fetch products and images; no API key or environment variables are needed.

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```powershell
npm run lint
npm run typecheck
npm run build
npm run start
node --experimental-strip-types --test tests\grid.test.mjs
```

Run `npm run build` before `npm run start`. The test command uses Node's built-in TypeScript stripping and test runner.

## Architecture

- [`src/app/page.tsx`](src/app/page.tsx) fetches products and categories in parallel, presents loading, error, and empty states, and filters products in the browser. Products are deduplicated by ID.
- The page initially displays eight products. An intersection observer reveals four more at a time after scrolling; a **Load more** button is also available. Changing the category resets the displayed count.
- [`src/lib/api.ts`](src/lib/api.ts) fetches and validates Fake Store API responses. [`src/types/plp.ts`](src/types/plp.ts) defines product, grid item, and slot types.
- [`src/components`](src/components) contains the product card, category filter, and rich slot components. The **Add to cart** button only changes its label; there is no cart.

## Rich slots

Configure slots in [`src/config/gridSlots.ts`](src/config/gridSlots.ts). The default banner appears after the second complete product row:

```ts
{
  id: "featured-promotion",
  type: "banner",
  insertAfterRow: 2,
  content: {
    title: "Discover something new",
    description: "Explore our collection of products.",
  },
}
```

`insertAfterRow` is a positive, one-based product row number. A slot is omitted until enough matching products are visible to fill that row. Multiple slots at the same position retain their configuration order. Supported types are `banner` and `sectionHeader`.

[`useGridColumns`](src/hooks/gridColumns.ts) follows the grid's Tailwind breakpoints: one column by default, two at `sm`, three at `md`, and four at `lg`. It returns `null` during server rendering and hydration, so slots are deferred until the viewport is known. Keep its breakpoints in sync with the grid classes in the page.

[`composeGridItems`](src/lib/composeGirdItems.ts) inserts configured slots among the visible products, and [`RichSlotRender`](src/components/richSlotRender.tsx) selects a component from its registry and spans all grid columns. To add a slot type, extend `RichSlotConfig`, create the component, and register it in `RichSlotRender`.

## AI tools used

GitHub Copilot, using the Copilot SDK in VS Code, assisted with implementation, validation, and documentation.

## Future improvements

- Add automated browser tests for filtering, scrolling, responsive slots, and error recovery.
- Use server-side pagination and caching for larger catalogs instead of downloading all products at once.
- Add localization and configurable currency formatting.
- Replace the mock button with a persistent, accessible shopping cart if cart functionality is needed.
- Adopt the standard Next.js TypeScript ESLint configuration when it supports TypeScript 7. The current Babel-based parser does not provide type-aware ESLint rules; `npm run typecheck` checks types and unused TypeScript declarations separately.
