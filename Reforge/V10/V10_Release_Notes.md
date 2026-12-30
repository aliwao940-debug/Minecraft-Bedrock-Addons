# Reforge V10 — Workshop Interface
Ali's actual V9 screenshots showed the standard server form running successfully on an Android phone. Its narrow gray frame, clipped subtitles, oversize item buttons and scrolling dashboard needed a structural redesign.

## Layout
- Wide, dark workshop frame: 384×220 logical units instead of the vanilla 225×200 reference frame.
- Dashboard: two columns of five action cards with a separate close footer; two condensed inventory-stat lines. No vertical scrolling on the dashboard in the layout design.
- Recovery preview: up to six icon/quantity cards in two columns, with distinct Cancel, Previous/Information, and Next/Recycle footer controls. Only the final page exposes the explicit confirmation button. Clicking an ingredient still opens read-only details. Actual installed Minecraft item texture paths are retained.
- Material lab, records and settings: compact two-column card screens. Other dynamic forms (inventory, encyclopedia, queue, protection, material finder and selection lists) use full-width 26-unit compact icon rows and a scrollable content area. Native slider, dropdown, toggle and text-field forms use a wider modal shell.
- Coherent high-contrast slate, mint and white palette; compact labels, consistent icon size, quieter navigation, preserved semantic consume/return colors.
- Close control and native cancel remain non-destructive. The resource pack only defines replacement branch controls for titles marked Reforge; other forms use inherited vanilla dialog controls. If another pack wins the same server_form.json override, switch to Classic or change pack order. Reforge no longer relies on recolored default buttons for Workshop mode.

## Compatibility / fallback
Existing pack, module, block and item identifiers, all recipes, transactional engines, credit keys, data and inventory protections remain unchanged. The Workshop layout is default. In Table settings, set Interface to Classic; if the new screen does not render correctly, crouch with an empty hand and interact with the table to toggle Classic, stand up, then interact again. This uses normal native forms without the theme marker. Crouch again to return to Workshop. Do not test on your active Realm until QA on a disposable world passes.

## Validation
49k deterministic comparisons and existing native-form mock regressions, plus layout routing, fixed collection-index maps, assets, cancellation, classic fallback and official stable Script API declaration checks. The V10 UI has not yet been rendered inside Minecraft; V9 user screenshots confirm the original table and preview only. The QA world contains the exact V10 resource and behavior pack, plus the separate damaged sword fixture.

Implementation reference: [Bedrock Tile Menu](https://github.com/markeev/bedrock-tile-menu) (MIT) describes scope-by-title and collection-index button mapping. Original UI geometry, asset palette, form transport and templates generated for Reforge. Vanilla controls and factory names are referenced through inheritance, not repackaged.
