# Farmwright V6 | Industrial Production

28 current farm blocks: all 14 standard V5 mechanical/native farms and a new industrial version of every one. The old decorative V1-V3 IDs remain hidden compatibility records. Standard V5 construction coordinates, material prices, paid starter stock, crop targets and actual blueprint geometry are unchanged.

## Real production scale

Industrial crops, cane, bamboo, pumpkin, melon and cactus use **32 stations and eight shorter independently drained collection lines**. Standard wheat and fruit had 12 stations and two banks; standard cane/bamboo/cactus had 16 and two banks. Industrial wheat's hopper routes are at most 11 hopper cells per bank, rather than a single shared 20-cell row route. Each bank has a real chest and independent inventory.

Industrial Wool: 16 paid starter sheep and separate real shears dispensers, eight banks. Industrial Honeycomb: 24 hives, bees and shears dispensers in four greenhouse rows, eight banks. Industrial Egg: 24 starter chickens in four separate collection pens. Industrial Mob: three stacked natural dark spawning decks, water transport channels, dry fall shaft and three real hopper collection banks.

These are actual increased physical station counts and storage capacity, **not measured output-rate claims**. Real farm output still depends on vanilla growth, redstone, loaded chunks, animal behavior, hopper throughput, difficulty and spawning conditions.

## Redstone and efficiency

The new assisted controller releases a batch of actual redstone power blocks after six game ticks, instead of waiting for the next 40–60 tick controller call. Leases prevent delayed callbacks from clearing a newer pulse. A stale powered cell is recovered on the next core tick after restart/unload. Standard controllers check at most 24 targets and issue at most four actions per tick; industrial controllers check up to 48, issue up to eight and are scheduled at 24–36 ticks. Missing banks are isolated. For a bank with no free slots the assisted harvest pulses wait, and mixed crop output reserves two free-slot credits conservatively. Native observer, egg, cactus and gravity mechanisms continue under actual vanilla rules; the script cannot promise to stop those when storage fills. Replanting consumes actual collected or paid seed; no output items are minted. Dispensers require real stocked shears. No global scans or forced ticking areas are added.

## New UI

The direct visual catalog defaults to the fourteen standard families. Use Filters → Industrial or All sizes to browse other variants, or switch Standard / Industrial directly from a recipe using its miniature cover. Material quantities and affordability are recalculated from the selected recipe. Industrial purchase may require a double supply chest; the actual 68-stack Industrial Wheat cost was verified through backpack + double chest mock transaction.

Click a placed controller to see station count, actual collection-bank free slots, unavailable banks, backpressure and stocked shears count. Inspect Storage to get a visual grid of up to eight actual bank chests. Tap any bank to read its coordinates and current item counts. Only the selected bank's detailed inventory is read. Pause sensor pauses script assistance, not independent native circuits.

Every industrial farm has its corresponding custom 3D miniature, real block/item_visual geometry and 512px UI cover; source-derived 4096px master renders are provided offline. Standard V5 models remain in the pack, along with the native smooth font. The old broken global font atlas is not bundled. Keep Farmwright above Reforge V35 RP to retain shared title routing.

## Test world

Import Reforge_V35_Farmwright_V6_Combined_Test_World.mcworld. Exact Reforge V35 and Farmwright V6 production packs and the separate disposable spawn helper are included. First spawn places both physical tables and supplies one standard wheat block plus six industrial farm blocks, a damaged sword and actual standard wheat ingredients. The Farm Crafter's industrial toggle is clickable without extra navigation. Walk well away from the hub (at least 40 blocks) and place on clear loaded terrain, facing away from the hub; stay outside the footprint until staged construction completes. Mob tower is 41 blocks tall and needs natural spawn conditions. Test rates and font in Minecraft, not a valued world.

## Verification

112 staged rotated mechanical builds, 456 physical actuator/collection layout contracts, 2,216 paid starter-spawn mocks, 88 physical power command mocks, 40 seed-backed replants, exact industrial bulk debit, bank backpressure, missing-bank isolation, missing shears and stale-release lease checks, and 47 indexed layout variants. All 29 native 3D models, placed/held visual bindings, atlas UV bounds, 512px runtime covers and 4096px masters, and textured Blender GLBs were verified. Standard V5 block coordinates, recipes and starter equipment were compared and unchanged. Combined test world checked byte-for-byte against both published addon archives.

Actual Minecraft client, natural growth, redstone signal propagation, item-drop collection, native rendering and live rates remain **unverified**. Images are source-derived 3D and form previews, not actual gameplay screenshots.

## Reproduce

Python 3 (Pillow/NumPy), Blender and Node with official 26.70 vanilla IDs and stable 2.0.0 API declarations. Run generate_blueprints.py, generate_packs.py, model_covers.py, render_models.py 4096, build_farm_ui.py, tests/integration.test.mjs, render_v6.py, export_glb.py through Blender, build.py. QA_build.py uses the blank fixture and exact Reforge V35 archive. The new industrial blueprint generator is industrial_blueprints.py. Previous V5 source/art originals and user-owned Reforge UI router retained.
