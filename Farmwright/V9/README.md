# Farmwright V9 — Bedrock circuit correction

This release addresses visible failures on the user's V8 mobile test: backwards pistons, reversed comparators, derailed adjacent hopper minecarts and an inundated mob drop shaft. It is a **runtime-unverified candidate**, not an assertion that every farm works. No production tick, fake loot, scripted harvest, replant or redstone controller. Only construction, initial livestock/equipment, and a one-time read-only diagnostic require scripts.

## What changed
- Bedrock pistons have nonstandard horizontal direction values (2 south, 3 north, 4 east, 5 west). Dispensers/hoppers keep the usual mapping. Comparators and repeaters store the direction from output toward input. Corrected all affected native circuits, including honey.
- Cane and bamboo retain standard observer/piston topology but now use mud over vertical hoppers, directly into separate banks. Pumpkin/melon likewise have mud fruit pads and downward pistons, with corrected two-hopper comparator clocks.
- Wheat uses a continuous serpentine rail layout and one powered collection cart per field, instead of a cart for every crop. Livestock grass/cart cells have isolated rail stops. Villager automation and spawn conditions still need real-world testing.
- Mob shaft open fence gates are intended to block water while allowing falling mobs. Natural spawning remains passive, not a redstone mob factory.
- Build phases defer plants, rails, comparators, wires and the clock power block until their supports are present. After assembly, static component types and orientations are checked once; issues are reported in chat without starting recurring production logic.
- 13 farm families with standard and industrial builds. 27 rebuilt 3D models (including the table), actual 4K model masters reduced to 512px runtime thumbnails. Existing placed V8 structures are not destructively replaced: use a fresh V9 disposable test world.

## References (mechanisms, not downloaded mod files)
The layouts and all add-on files were generated here; these sources guided mechanics:
- Layer-by-layer observer/piston reference: https://blockwerkmc.de/en/builds/automatic-sugar-cane-farm/
- Mud collection: https://minecraft.wiki/w/Tutorial:Sugar_cane_farming and https://minecraft.wiki/w/Tutorial:Bamboo_farming
- Bedrock piston and comparator mappings: https://minecraft.wiki/w/Piston and https://minecraft.wiki/w/Redstone_Comparator and https://minecraft.wiki/w/Redstone_Repeater
- Bedrock hopper clock tutorial (creator's published description plus reference construction): https://www.youtube.com/watch?v=p40XO_S3aJo and https://redstone.9minecraft.net/circuits/clocks/bedrock-hopper-clock/
- JC Playz Bedrock melon/pumpkin and wool tutorial descriptions: https://www.youtube.com/watch?v=Y3LpIx_bYBo and https://www.youtube.com/watch?v=6DeuYRvxVvY
- Mob fall shaft concept: https://minecraft.wiki/w/Tutorial:Mob_farm

The videos' public descriptions and written or layer-by-layer references were accessible. Full video playback and native Minecraft server physics were not verified.

## Test world
Import the new combined world rather than overwriting old builds. The first spawn sets up Reforge V35 and Farmwright tables, farm blocks, recipe supplies and a standalone native cane fixture. Bone meal one cane to trigger the observer and look for a harvested item in the chest. Normal farm production is then governed exclusively by vanilla mechanics. UI previews are generated from the pack's form payloads and geometry, not gameplay screenshots.
