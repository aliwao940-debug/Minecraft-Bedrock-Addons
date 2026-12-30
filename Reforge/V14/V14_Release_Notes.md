# Reforge V14 – Actual Client UI Repair

V12's real Android screenshots exposed two faults that the earlier structural
tests and layout renders did not detect:

1. The square source textures preserved their aspect ratio, so rectangular
   borders, button fills and the wide window rendered as isolated squares.
2. A static index on an ordinary panel was ignored by Bedrock, and the
   surrounding plain panels were not collection-aware. Consequently each
   visible label and sprite was reading collection item zero.

This release explicitly stretches decorative surfaces with keep_ratio:false.
Every one of the 419 indexed button instances is now a native indexed button
inside its own collection_panel, with the icons and labels inside the native
button content and click binding to button.form_button_click. Generic dynamic
lists retain the native factory. No collection_name is attached to a plain
panel; item sprites retain their aspect ratio. Native button inheritance
provides default, focus and press actions. The layout, Noto Sans styling,
tile sizes, fixed navigation, colors and saved settings remain intact.

An independent, unmarked standard Minecraft confirmation is temporarily
required after custom visual recycling confirmation. It displays the actual
input, output, cost and credit quantities. Cancel keeps the inventory
unchanged; nothing is committed by the visual click alone. This safety step
will be reconsidered once the repaired rendering has been tested in-game.
Classic remains available by crouch-empty-hand interaction and then
standing up and reopening the table.

The actual Android screenshots are private and are not included in this
repository. The V14 test world contains the exact release packs. Open the
Recycler Table: dashboard cards should display distinct actions, and the
damaged sword refund should show one sword consumed, two diamonds and one
stick returned. Use the stock safety confirmation only if the values agree.
The QA helper can confirm the expected actual inventory state.

Source references: Microsoft's JSON UI ui_element reference documents
keep_ratio; Mojang's server form uses the native collection click binding.
The json-ui-builder-web project's README describes the in-game error
when static indexes are placed on ordinary panels, and its public exporter
documents the collection_panel/native button structure:
https://github.com/UnknownMaker-dev/json-ui-builder-web
https://github.com/MicrosoftDocs/minecraft-creator/blob/main/creator/Reference/Content/JsonUiReference/Examples/JsonUiComponents/ui_element.md
https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/ui/server_form.json
No third-party project code or assets from that editor are bundled.

Automated source/geometry/collection/Script API/transaction tests passed.
Rendering on a real Minecraft client has NOT yet been re-tested. V12 and V13
should not be used for custom visual recycling pending V14 validation.
