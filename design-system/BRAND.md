# Dallah Pharma brand notes

## Direction
- **Product:** Riyadh-based SFDA-GMP pharmaceutical manufacturer and distributor, supplying Saudi and GCC hospitals and pharmacies.
- **Character:** exact, rooted, institutional (not "clean/modern").
- **World:** a certified production floor and the printed label on a medicine box.
- **Moment:** the facility photograph in the hero, and the product-line photograph on white.
- **Signature:** the *spec label*, a mono key/value row (`CERTIFICATION  SFDA-GMP`) used for certifications and facts, like the printed block on a pack.

## Palette (kept from the live brand, refined)
| Token | Hex | Use | Contrast |
|---|---|---|---|
| Pine 900 | `#063D21` | brand green, dark surfaces, headings | 12.4:1 on white |
| Pine 800 | `#0A4A29` | hover/raised on dark | white on it 10.4:1 |
| Orange 500 | `#F68D35` | brand orange: buttons, marks, labels **on green only** | 5.2:1 on Pine 900, 2.4:1 on white (fails as text on white) |
| Orange 700 | `#A94F08` | orange as text/ink on light surfaces | 5.1:1 on `#F3F6F4` |
| Ink | `#0F1A14` | body text | ~17:1 on white |
| Slate | `#4A5650` | secondary text | 7.0:1 on `#F3F6F4` |
| Surface | `#F3F6F4` | alternate sections (green-tinted neutral) | n/a |
| Line | `#0F1A14` at 12% | hairlines | n/a |

Dropped: Nicepage template blue `#478ac9`, red `#db545a`, teal `#2cccc4` (never visible on the real page), yellow `#f1c50e` kept only as the thin hero wave from the source photo.

## Type
- Display: **Newsreader** (serif, keeps the brand's Georgia character with more refined text shapes); fallback Georgia.
- Body/UI: **IBM Plex Sans**; fallback Segoe UI, system-ui.
- Spec labels and figures: **IBM Plex Mono**.
- Fonts load from Google Fonts. If offline, the fallbacks apply and the layout still holds.

## Logo
`assets/images/Dallah-w.png` is the white version only (335x211). Use it on Pine 900 or over the hero image. A coloured version was not available on the source site, so a light-background logo needs to come from the client.

## Voice (from the source copy)
Plain, factual, regulatory vocabulary (SFDA, GMP, CTD). Keep: "Delivering pharmaceutical excellence", "Built on quality and care". Avoid hype words. Always attach a number to a claim when the source has one.

## Rules
- Orange text on white or on Surface is never `#F68D35`; use Orange 700.
- Primary button: Orange 500 fill with Ink text (7.5:1) on dark or light.
- One bright moment per screen; everything else quiet.
- Body 17px / 1.6, max 68 characters per line.
