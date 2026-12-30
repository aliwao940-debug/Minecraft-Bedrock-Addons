# Reforge V23 · English & Arabic

Open Recycler Table → Recovery Journal → Table Preferences → Language / اللغة.
Choose English or العربية. The interface updates immediately and the setting persists for each player independently. English remains the default. Both the Workshop and Classic forms use the selected language, without changing the game's global language or its font files.

## Localization
- Offline Argos Translate English→Arabic model (1,919 draft entries), followed by reviewed Modern Standard Arabic terminology and corrections.
- 1,492 known item and ingredient labels: 1,423 exact registry-name matches sourced from Mojang's Arabic Java Edition localization, remaining Bedrock-specific aliases reviewed. Generic official template/banner labels were disambiguated.
- 423 reviewed overrides cover core screen titles, action labels, inventory, settings, warnings, aliases, and variant labels. The merged phrasebook contains 1,940 entries. Unrecognized modded names or technical identifiers may remain in their source language rather than inventing a translation.
- Arabic and English inventory, recipe, ingredient and protection search; Arabic normalization handles vowel marks and common alif variants.
- Actual item icons, numeric quantities, signed refund badges, identifiers, native button indexes, transaction bookkeeping, and 1,818 recipe routes unchanged. Only preferences adds a seventh useful card.
- Arabic text stored in logical Unicode, not manually reversed or globally replacing fonts. Bedrock 26.70+ includes native Arabic/Persian joining/RTL. The preview uses captured forms and Noto fonts with shaping; actual client rendering remains unverified.

## Translation provenance
- Argos model index: https://github.com/argosopentech/argospm-index (model translate-en_ar, v1.0).
- Argos Translate: https://github.com/argosopentech/argos-translate
- Mojang official Java 1.21.11 asset index (ar_sa locale): https://piston-meta.mojang.com/v1/packages/bda29aadf2d68522df61f4d69bd74fe17c32b354/1.21.11.json; selected item labels matched to Bedrock registry. Exact locale asset SHA1 d0071472e58f4a8048ec8fe92929b67da9a1f387. Only chosen labels are included in dictionary; no entire locale or game asset bundle.
- Bedrock Arabic rendering release notes: https://www.minecraft.net/en-us/article/minecraft--bedrock-edition-26-70-changelog
- Sources: translate_draft.py, compile_arabic.py, arabic-reviewed.tsv, arabic-review-summary.json, translation-input.json and translation-draft.json. To reproduce, download model from Argos index and the official locale from Mojang asset service. Model weights and preview fonts are not bundled.
