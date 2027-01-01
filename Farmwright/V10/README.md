# Farmwright V10 • Native Structure Engine

V10 is an architecture replacement, not another set of farm-specific patches. The 26 V9 farm blueprints are retained; the deployment engine, template format, and storage UI changed.

- Each design is compiled to four real Bedrock `.mcstructure` assets under `structures/farmwright` (104 templates).
- Full block-state palettes are selected from Minecraft Bedrock 1.26.70 runtime block data (minecraft-data), with standard little-endian NBT version 1 matching Microsoft's sample structure schema. Native piston block entities, empty vanilla stores, paid initial hopper/dispenser stock, and native water tick information are serialized in the templates.
- One call to stable `world.structureManager.place` loads a complete machine, with no animation. No per-block world construction script, no scripted redstone production, no fake output, no custom controller after deployment.
- Preflight uses at most three native volume checks to reject occupied/unloaded space. It excludes only the paid deployment block. A lock prevents replay on partial failure; no refunds are invented.
- Collection happens directly in ordinary Minecraft hoppers and chests. All collection-bank/controller screens, menu routes and runtime inspection methods were deleted. Old marker block identifiers remain inert for world compatibility. Supply chest linking is retained only because it actually supplies paid construction ingredients.
- Starter actors (animals, carts and villagers) are created once after successful placement, if needed. Villagers' paid starting inventory is initialized once. No actor or item production is scripted afterward.
- The test world places the exact same packaged native sugar cane template near spawn rather than using a separate staged construction script.

## Testing and limitations
All 104 binary files were independently parsed; native template load simulation verified all rotations and 199,044 placed block/state comparisons, including paid container contents. Integration tests exercised the actual JavaScript craft and deployment entry points with a mock native structure adapter. The occupied site, unloaded site, entity collision, unmodified failure, and partial failure paths were checked. Reforge V35 routing is unchanged; 36 active Farmwright UI layout variants passed.

Live Minecraft was not available: official Bedrock 1.26.70.3 and 1.26.71.1 server download endpoints returned HTTP 503. No claim of measured throughput or confirmed live redstone timing. Please use a fresh test world; old V8/V9 structures are not modified. Native structures can also be loaded manually in a creative test world using `/structure load farmwright:sugar_cane_farm_native_r0 ~ ~ ~`, without the farm deployment event (actor-dependent designs need their starter animals/carts).

## Technical references
- Microsoft stable StructureManager API: https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/StructureManager?view=minecraft-bedrock-stable
- Mojang/Microsoft example structure archive schema: https://github.com/microsoft/minecraft-samples/tree/main/structure_blocks_sample_behavior_pack
- Bedrock NBT format: https://wiki.bedrock.dev/nbt/mcstructure
- Block-state dataset: https://github.com/PrismarineJS/minecraft-data
- Original mechanism references: https://blockwerkmc.de/en/builds/automatic-sugar-cane-farm/ and https://www.youtube.com/watch?v=p40XO_S3aJo

All build templates and addon files are original generated data. References are not bundled as downloaded maps or creator files.
