# Reforge V7.1 disposable on-device QA lab

Download and open the .mcworld in Minecraft Bedrock 1.21.90 or newer (target 1.26.71.1). This is a separate fresh test world, not an update to a live world.

1. Enter the world; the separate QA pack places the real Reforge Recycler Table and equips an ordinary damaged diamond sword. Read the setup PASS or ERROR in chat.
2. Interact with the table, choose **Recycle held stack**, and screenshot the refund preview.
3. Cancel, close, reopen and confirm. Screenshot the in-game QA PASS and inventory. Expected: no sword, exactly 2 diamonds and 1 stick.
4. If any issue occurs, send the actual screenshot or content log.

Original V7.1 behavior and resource pack entries match the published release byte for byte (release SHA-256 4a188b5cff31952a735a4cac2cd2fb844259fda1f0a22e1cda3770f14d07c07d). QA companion is independent and uses stable 2.0.0 Script API. The world is based on the Microsoft MIT-licensed fresh Build Challenge fixture, https://github.com/microsoft/minecraft-scripting-samples/tree/73a171fc8393a1052b4ca0669dc82231f775d8b1/build-challenge/worlds/default ; license included inside the archive.

Validation: ZIP integrity, NBT level.dat and pack references, exact release pack byte equality, JavaScript syntax and official 2.0.0 declaration type checks passed; mocked QA setup, no duplicate, unchanged-on-retry, exact refund, mismatch rejection and nonempty-inventory preservation passed. **Actual Minecraft import/gameplay is not yet verified.** No telemetry or network access in QA helper. It does not inject or simulate UI interaction.

World SHA-256: 443e194d1971e67b2131cac1dbc09a95c5639e8b8a4757b17066f8ba1cd51978.
