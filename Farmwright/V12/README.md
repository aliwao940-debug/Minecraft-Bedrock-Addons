# Farmwright V12 — Integrated Machines

An original Minecraft Bedrock add-on. Place the crafted farm block to load one complete native MCSTRUCTURE. No scripted crops, fake drops, output bank, or ongoing production controller.

## What changed
V11 duplicated small machines and wrapped them in a large generic building. V12 replaces all 36 active templates with eighteen purpose-built machine families, each in Standard and Industrial size. Every blueprint has one integrated architecture, one native output chest and a shared collection spine. Production mechanisms and actual coordinates differ by crop: long piston galleries, continuous villager terraces, connected rail paths, suspended cactus lattice with water catchment, a shearing mill, aquatic treatment tower, shared bee flight hall, fox orchard, hen loft, single dark gravity tower and single village ironworks.

The user-supplied reference was **Insta farm V4.0 by EndXenoc (2021)**. It was read as a mechanical-design reference only. Its original native files show genuine stacked production decks and collection systems: e.g. 750 crop cells per crop farm, 384 fruit pistons, 448 cactus and 60 wool dispensers. All V12 assets, coordinates, palette selections, code, textures and structure files are independently generated; no files or structure coordinates are copied from the reference. V12's industrial field terraces have 1,100 planted cells, the fruit gantry has 380 stems and harvest pistons, the cactus lattice has 441 plants, cane/bamboo 272, wool 96 sheep, and kelp 230 plants. These are configured physical capacities, not measured output/hour.

## Notes
- Real vanilla redstone / villagers / passive growth depending on mechanism. Keep all chunks loaded, simulation distance 6 or greater, allow clear placement volume and use normal appropriate difficulty and game rules.
- Crop villagers need mob griefing, daily work, jobs and seeds. Iron must be isolated from other villages. Hives need maintenance. Sheep shears wear out. Natural mob spawn rates, collection efficiency, physical redstone timing, and exact mobile rendering require Bedrock playtesting.
- One native chest is intentionally a throughput and storage limit; empty it regularly.
- Existing built V11 facilities are not altered. Newly placed V12 capsules use the new layouts. Legacy IDs are retained in the pack.
- Reel/YouTube playback was not claimed. User's supplied reference archive was analyzed offline; no part of that archive is distributed.
- The test world is self-contained: V12 behavior/resource packs embedded byte-identically, 36 ready farm blocks, one preloaded cane tower, material chests and table. No Reforge requirement. Import as a fresh world.

## Rebuild
Install the pinned npm packages. Run `python generate_blueprints.py`, `python generate_packs.py` (preserve inactive legacy block definitions if rebuilding a release), `node compile_structures.mjs`, `python model_covers.py`, `python render_models.py 4096`, and `python build_farm_ui.py` if UI geometry is changed. Then `node tests/integration.test.mjs`, `python render_v8.py`, `python render_facilities.py`, and `python build.py`. For the standalone world, use the standalone V11 repaired test world as `base.mcworld`, then run `python QA_build.py`. The test helper's recipe prices are populated from the current cane blueprint. Run the tests in `tests/`, including `integrated_layout_test.py` and `native_nbt_test.py`. Optional `blender -b --python export_glb.py` produces the 37 textured mesh exports; 4K artwork is generated separately to avoid massive runtime textures.
