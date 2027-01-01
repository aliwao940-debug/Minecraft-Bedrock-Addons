# Farmwright V5 | 3D Farm Covers

Every one of the fourteen active automatic farms has its own hand-authored 3D voxel miniature. The Farm Crafter also has a real custom workbench model. Every active farm block and its controller binds its own model; the placeable farm block and table explicitly use the same geometry and material atlas in the inventory/held item visual. The miniature is a representative cutaway, not the full deployed footprint.

## What's changed
- 15 unique Bedrock geometry files, 1,458 physically modeled textured cuboids, one original edge-padded 256px texture atlas.
- Identical miniature art from actual shared geometry: 512×512 runtime covers and genuine 4096×4096 transparent rendered masters for all 15. No 4K textures loaded into Minecraft; the 4K covers remain separate.
- Every active farm has its own GLB file exported by Blender from the same cube/UV specification. GLBs are optional inspection/editing assets and do not need to be installed.
- Two larger visual cards per page, farm-specific colors and crop/machine details, no redundant display-plinth overlay, matching 3D table brand and pack icon.
- V4's blueprint costs, farm geometry, mechanical controller and inventory transactions remain byte-identical. Current active farms are Wheat, Carrot, Potato, Beetroot, Nether Wart, Sugar Cane, Bamboo, Pumpkin, Melon, Cactus, Egg, Honeycomb, Wool and Mob Farm. Old compatibility blocks remain hidden.
- Native smooth font retained without replacing global font atlases. The shared Reforge V35 router uses unchanged layout geometry.

## Installation
Import Farmwright_V5.mcaddon. Craft and place Farm Crafter from the existing recipe (4 copper, 2 iron, 2 redstone, crafting table). Tap the placed table. Search, select farm, see required materials, then craft the farm block. The farm block has its own miniature geometry and transforms into the full farm on placement. Existing V4 identifiers are unchanged.

The combined Reforge_V35_Farmwright_V5_Combined_Test_World.mcworld contains exact production Reforge V35 and Farmwright V5 packs, plus the separate disposable spawn helper. It places both tables, gives seven active farm blocks, damaged sword and materials. For other models use creative inventory search or craft through the table. Place farms on clear ground away from the lab and wait outside the site while they assemble. Keep Farmwright RP above Reforge V35 to use the shared title router.

## Verification and honest limitations
All fifteen native geometry/UV and item_visual registrations, matching 512px and true 4096px images, bounded cuboids, and textured Blender GLB exports checked. V4 economics and mechanical engine byte-identical; V5's 38 indexed UI layout variants and existing mocked mechanical/table interactions pass. Actual Android native geometry rendering, controller mechanics, and gameplay remain unverified. Previews show the exact source models, not screenshots of Minecraft. The actual full farm structures remain V4's automatic machine designs; no invented runtime proof.

## Reproduce
Python 3 + Pillow + NumPy and optional Blender 4.x. Node dependencies match V4 (stable Script API 2.0.0 and official 26.70 vanilla ID data). Run generate_blueprints.py, generate_packs.py, model_covers.py, render_models.py 4096, build_farm_ui.py, tests/integration.test.mjs, render_v5.py, Blender export_glb.py, and build.py. Reproduce the combined test world via QA_build.py with the prior licensed blank QA fixture and exact Reforge V35 archive. Model tests require generated Masters/ and Models/ assets.

## Official references
- [Custom block geometry/materials](https://learn.microsoft.com/en-us/minecraft/creator/documents/advancedcustomblocks?view=minecraft-bedrock-stable)
- [Bedrock 1.12 geometry schema](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/schemasreference/schemas/minecraftschema_geometry_1.12.0?view=minecraft-bedrock-stable)
- [Item visual component](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_item_visual)
- [1.21.60 graduation of item_visual](https://www.minecraft.net/tr-tr/article/minecraft-1-21-60-bedrock-changelog)

New miniatures, textures, atlas, and renders are original authored assets. No third-party model or artwork was copied.
