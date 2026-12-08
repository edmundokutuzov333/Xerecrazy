# Partial import limitations

Five imported pages: /, /loja, /d/pcs-gaming, /d/componentes, /d/perifericos.

## Verified
All five pages render on desktop and phone without horizontal overflow. Existing routing test passed and build log reported build OK. Phone menu opens with all fourteen observed links and closes with Escape. Search displays captured products and responds to typed queries. Empty cart opens and its shop link reaches /loja. Screenshots and control results are in ledger.json.

## Not restored
- All five pages, desktop and phone: product quick view, add-to-cart, category filters and inventory-dependent sorting. The source inventory/order service was not recovered by the visual import.
- Home, desktop and phone: carousel switching and refresh-rate comparison dragging/motion remain captured static states. Other source animations were not fully verified.
- Search is limited to captured products; the full source catalogue is not present.
- Product details, PC builder, brands, deals, contacts and other department pages were not imported. Links preserve the source paths on the preview origin.
- Source first-paint loading states vary before inventory loads; screenshots record that variation rather than treating it as missing preview content.

## Media and flow
Downloaded product images and source fonts are preserved. No video or canvas elements were found in the reviewed pages. No source checkout, login, or order was submitted. No panels were moved into normal flow.
