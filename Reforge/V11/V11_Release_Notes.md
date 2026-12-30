# Reforge V11 — Visual Recycler

The new workshop uses actual game texture references for each item. The
confirmation screen shows input and recovered materials side by side, with
an arrow, prominent signed quantities, optional names, and a fixed footer.
For example, a diamond sword displays −1 beside its sprite, with +2
diamonds and +1 stick next to their own sprites. Tap an item to inspect its
full name and recipe details. Unknown or ambiguous sprites retain identifying
captions. Costs, credits, and kept items remain separately identified.

Inventory, recipe encyclopedia, original materials, batch selection, queue,
protection vault, and material finder use three-column sprite galleries.
The table crafting guide displays its actual 3×3 recipe and result using
game item textures. The dashboard keeps concise navigation labels.

Recovery engine and fit algorithms are byte-identical to V10; pack UUIDs,
saved preferences, protection, recipe credits, and history are preserved.
The QA world contains the exact V11 release packs and an independent test
helper. Import separately from existing worlds, use the Recycler Table, and
confirm the damaged sword refund. Expected: two diamonds and one stick.

The visual interface overrides the shared server_form JSON resource. The
Classic fallback is available under Table settings, or crouch with an empty
hand, interact with the table, stand, and open it again. Workshop client
rendering is not yet verified on Android; the automated tests verify native
button contracts, sprite references, safety, and recovery calculations.

Technical references: Mojang's stable Minecraft Script API npm declarations
@minecraft/server and @minecraft/server-ui 2.0.0; the scoped JSON UI tile
pattern from https://github.com/markeev/bedrock-tile-menu (MIT).
