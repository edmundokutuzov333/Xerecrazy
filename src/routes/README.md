# Route structure

The file routes are thin metadata wrappers. Shared page layouts, catalogue interactions, builder state, persistent cart and navigation live in src/components/storefront.tsx. Commerce validation and quote construction live in src/lib/commerce.ts and are exposed through src/server.ts.
