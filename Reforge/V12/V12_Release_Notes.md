# Reforge V12 – Midnight Alloy

A complete visual polish of the V11 workshop: midnight indigo surfaces,
brushed slate cards, lavender highlights, coral input and turquoise recovery
lanes, high-contrast hover/pressed states, and a graphical direction arrow.

All scoped custom labels use Bedrock's native smooth font (Noto Sans), with
bold emphasis on action labels, titles, body copy and quantities. Semantic
colors are applied in the native form transport. Native modal input widgets
are retained intentionally, with bold field labels/options and a matching
Apply action; those inherited controls may keep platform font rendering.
No default8.png or global font resources are overridden. Classic mode is
unchanged for action screens and is available via Table settings, or crouch
with an empty hand, interact with the table, stand up and open it again.

The recovery engine and fit algorithms are byte-identical to V11. All
previous pack identifiers, preferences, saved credits and inventory safety
checks are preserved. The V12 test world embeds the exact new packs.

The preview renderer uses local Noto Sans Bold and the real add-on UI
geometry and textures. Its Minecraft sample item textures come from the
official Mojang bedrock-samples repository; they are not included in the add-on.
The pictures are layout renders, not Minecraft gameplay screenshots.

Technical reference: [Mojang resource pack UI templates](https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/ui/ui_common.json)
use the smooth font type; the [native server-form factory](https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/ui/server_form.json)
provides the collection and submit bindings used here. The Minecraft
Noto Sans smooth font is documented at https://minecraft.wiki/w/Noto_Sans.
Stable Script API declaration checks use @minecraft/server and
@minecraft/server-ui 2.0.0. Noto Sans is used as a native game font rather
than globally replacing the user's installed font packs.
