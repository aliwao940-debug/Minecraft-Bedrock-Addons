# Reforge V13 – Streamlined Workshop

Keeps the Midnight Alloy colors, bold native smooth (Noto Sans) font, item
sprites and graphic input/recovery arrows. Larger galleries now use four
columns, with up to eight cards in two compact rows. Small galleries retain
three columns. The navigation strip stays accessible while the item list
scrolls. Previous, Next and Back retain their original native response indexes.
The quick batch/queue review or mode switch also stays visible in the strip.

The modal Apply button and read-only information Back button stay outside
their scrolling contents. Large recovery previews use denser two-row cards.
Repeated review instructions and queue descriptions were shortened without
removing the transaction warnings, credit detail or inventory safety checks.

Renderer: a single shared long-form header/frame/close button and one
review footer per material count replace repeated shells. Published UI JSON
shrunk from 834,291 to 315,549 bytes (62.2%, including whitespace removal);
typed control declarations dropped from 917 to 596 (35.0%).
These are measured source/structure reductions, not a measured FPS gain.

All gameplay algorithms, registered recipes, UUIDs, saved preferences and
transaction protections remain unchanged. Engine and fit files are identical
to V12. The exact V13 pack is embedded in the disposable test world.
All 69 gallery count/foot combinations and 28 review split cases have
exhaustive structural gate and native index checks. Real Minecraft client
rendering remains unverified. The Classic fallback remains accessible by
crouching with an empty hand, interacting with the table, standing up,
then reopening. No global font resources are overridden.

The previews are source-geometry renders with actual game item textures
from the public Mojang bedrock-samples references. They are not gameplay.
