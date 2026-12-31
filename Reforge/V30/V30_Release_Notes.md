# Reforge V30 — Imperial Foundry
## Interface
- Large, dedicated primary recycling tile plus two stacked secondary actions. No held stack action or personal protection vault.
- Six square item display bays, with search, clear, page controls and Back on a separate fixed command rail. Native index and input contracts maintained.
- Enlarged recovery preview wells and simpler input/recovery headings. No extra confirmation, and successful transactions close automatically.
- Two-column, horizontal settings controls with larger readable Arabic/English labels.
- Emerald/antique-gold palette; original icon art rendered at 192 px, primary emblem at 384 px. Semantic input and return contrast tested.
## Art
1,469 mapped static views, 1,378 unique tile images. 633 cuboid/stair/slab projections, 89 additional fence/wall/pane/trapdoor geometry projections, 747 sprite-depth views, two vanilla fallback paths. 685 unique 128 px, 652 at 160 px and 41 at 256 px. Source texture detail is intentionally vanilla pixel art. These are static images, not live rotating meshes.
The separate Model Masters ZIP contains twelve 4096×4096 PNGs and an 8192×8192 diamond sword, rendered from original sprite and block-face data at the requested resolution. They are not placed in the game pack. Run generate_tiles.py against the official sample resource pack with --master-size 4096 (or 8192) --master-items minecraft:diamond_sword (or other mapped IDs) to export any model without altering installed pack.
## Research and constraints
Mojang official sample art v1.26.70.3: https://github.com/Mojang/bedrock-samples/tree/v1.26.70.3
Microsoft texture budgets: https://learn.microsoft.com/en-us/minecraft/creator/documents/texturebudgets?view=minecraft-bedrock-stable
Microsoft memory and performance guidance: https://learn.microsoft.com/en-us/minecraft/creator/documents/practices/improvingperformanceandresourceusage?view=minecraft-bedrock-stable
Microsoft recommends budget-conscious textures and scaling by device tier. Each 4096² RGBA image represents 64 MiB; 1469 would represent 91.8 GiB. Each 8192² image represents 256 MiB; all would represent 367.25 GiB. The exact RP PNG texel total times four is 147,234,432 bytes, near the published 150 MB Tier 1 add-on estimate; runtime allocation, handles and other installed assets are not captured in this number. The pack has more unique image handles than Mojang's recommended 800 for add-ons; client memory/performance not verified. No 4K/8K assets are loaded by the pack.
## Validation
Exact addon and QA world; existing engine/catalog IDs and recipes preserved, no unsupported claim of every vanilla or arbitrary addon recipe. Automated behavior, geometry/gates, asset dimensions and palette checks, official Script API 2.0.0 declaration validation. Preview JPEGs are rendered from actual native form payloads and UI definitions; not Minecraft gameplay. Actual Android client confirmation remains pending.
