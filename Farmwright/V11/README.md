# Farmwright V11 — Industrial Glass Facilities

V11 uses V10's native structure engine. It preserves the original production mechanisms, expands them into complete glass-enclosed buildings, and adds five new resource families. All 36 variants are precompiled Bedrock structures (144 orientation-specific files). No production scripts or storage menus.

## Facilities
- Standard and industrial modules are physically doubled where practical, using horizontal wings or stacked levels, with glass walls, colored stained glass, waxed copper beams, deepslate foundations, sea lanterns, service corridors and roof frames.
- Industrial sugar cane and bamboo: 256 planted stations each (61×64 footprint); pumpkin and melon: 192 each. Industrial wool: 96 sheep, honey and honeycomb: 24 hives each, wheat: 200 plots, carrot/potato/beetroot: 192 plots each. Ironworks use one actual village, not two merged villages.
- One accessible collection chest per structure. Every former collection outlet is converted to a native hopper or composter input. Physical collector paths route to three hopper feeds of one ordinary chest. No invisible transfers. The chest's 27 slots and vanilla hopper speeds still limit storage and throughput; empty it periodically.
- No custom controller; collect directly at the front opening. Separate nearby supply chests at the Farm Crafter actually provide paid ingredients for big recipes and are not part of the output system.
- Every recipe is within the combined player inventory and up to eight double chests' material capacity. One starter shears per sheep and sixteen bottles in each of nine slots per honey dispenser keep industrial crafting practical.
- New families: kelp (waterlogged roots, observer/piston, surface transport), sweet berries (fox harvest, isolated hopper carts), honey (full-hive comparator with bottles), bone meal (cactus into actual composters), iron (village-dependent golem spawn platform and dry lava-blade chute). Iron and villager/fox mechanics, fluid behavior and native production rates require actual Bedrock validation.

## Farm Crafter
Changed to a single native full-cell collision/selection box using the boolean components, with the visual geometry inset 3% from the outline. Intended to remove the reported selection-outline flicker; client rendering still unverified. Existing IDs and crafting recipe retained. No UI storage banks or controller screens.

## Validation
The actual native binary parser independently checks all 144 files' complete block palettes, waterlogged secondary layers, piston-arm entities, paid starter inventory, one chest each, and every output hopper path (clock hoppers exempt). A mock actual deployment checks all placed blocks and state permutations, collision/unloaded/failure handling and one native structure placement. Source-rendered 3D covers are 4096×4096 masters downsampled to 512px for the pack. Preview boards and facility isometric views come from actual source coordinates; not gameplay screenshots.

## References
- V10 stable native structure engine: https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/StructureManager?view=minecraft-bedrock-stable
- Default selection outline component: https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_selection_box
- Kelp module tutorial description: https://www.youtube.com/watch?v=EghRuaqXyhg
- Fox harvest: https://minecraft.wiki/w/Tutorial:Sweet_berry_farming
- Bedrock iron village mechanics: https://minecraft.wiki/w/Village_mechanics and https://www.youtube.com/watch?v=ISnwaumJ-ig
- Native block palettes from https://github.com/PrismarineJS/minecraft-data

No actual client/server runtime was available to the author. Earlier V10 gameplay was reported significantly better by Ali. V11 enlarges physical builds; the new mechanisms and selection outline await in-game confirmation. Use a fresh disposable V11 test world rather than modifying an existing V10 farm. Set simulation distance at least 6 for industrial-sized facilities, and leave enough flat empty land before placing a farm capsule.
