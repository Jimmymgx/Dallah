# Dallah Pharma website audit

Source: https://site36824534.nicepage.io/ (Nicepage-built, 17 pages). Audited 2026-12-06.

**Scope and confidence.** Only the homepage was rendered in a browser (desktop 1440 px and mobile 390 px screenshots in `screenshots/`). The 16 inner pages were audited from their downloaded HTML and extracted copy (`content.md`), not visually, so layout findings for them are unverified.

## 1. Sitemap

| Group | Pages |
|---|---|
| Top level | Home, About Us, Organizational structure, Careers, Pharmacovigilance, Contact Us, News & Insights |
| Our Business | Our Business, Manufacturing, Distribution, Marketing, Partners |
| Products | Our Products, Pharmaceutical, Medical Devices, Cosmetics, Herbal |

Navigation lists "News & Insights" twice and has no "Quality" page, although the footer links to "Quality".

## 2. Brand (measured from the rendered homepage)

The Nicepage stylesheet's blue `#478ac9` is the template default and is **not** used on the page. The real brand is green and orange:

| Role | Value | Where |
|---|---|---|
| Deep green (primary) | `#063D21` | footer, dark sections, headings |
| Orange (accent) | `#F68D35` | labels, outline buttons, banner overlays, footer headings |
| Ink | `#111111` | body text |
| Slate | `#555C66` | secondary text |
| Surface grey | `#F2F2F2`, `#F9FAFC` | alternating sections |
| Light blue | `#ADCCE9` | minor, appears 3 times |
| White | `#FFFFFF` | text on green and photo |

Fonts: **Georgia** (serif) for headings, **Open Sans** for navigation, buttons and some body text. Roboto is loaded but unused. The logo (`Dallah-w.png`) is a green shield with an orange ellipse and "Dallah Pharma" wordmark. The hero also uses the Saudi flag and Riyadh skyline, plus a yellow `#f1c50e` wave line.

## 3. Findings

### High
- **Large empty sections in the full-page capture.** "Our Business", "Our Products" and the dark green band show no content at all in the capture (roughly 1,800 px of blank space on desktop). These are probably scroll-triggered (Nicepage animations) or lazy-loaded content that a full-page screenshot never scrolls into view. I saw exactly this artifact on my own redesign (a `loading="lazy"` image stayed blank in a full-page capture and loaded once scrolled), but I did not confirm it on the original site. Either way, content that is invisible until scrolled is fragile for slow connections and users with reduced motion.
- **Template leftover copy:** the Our Business page still contains Nicepage placeholder text ("Sample text. Click to select the Text ... Element.") inside a live paragraph.
- **Orange on white fails contrast.** `#F68D35` on white is about 2.4:1 (needs 4.5:1 for text). It is used for small labels ("WHO WE ARE", "OUR BUSINESS"), outline buttons and the closing heading.
- **Hero text sits over a busy photo and video** with weak separation; the headline relies on the green gradient only.
- **Placeholder and off-topic links:** social links point to `facebook.com/name`, `twitter.com/name`, `instagram.com/name`, and one link goes to an unrelated Investopedia article.

### Medium
- **Weak hierarchy and rhythm.** Isolated icons, thin vertical connector lines, and a floating Vision 2030 logo float in large white gaps with no clear grouping. Section order alternates white, grey, orange, white, green without a system.
- **Two competing headline styles:** orange Georgia for the closing CTA versus white Georgia in the hero.
- **Heavy, unoptimized media:** `DallahVO.mp4` 9.3 MB, hero video 3.6 MB, several PNG/screenshot files of 300–690 KB, and 11 files named `Screenshot2026-*.png` used as content imagery.
- **Typos and inconsistencies:** "Cosmatics" in nav, "Medical Device" versus "Medical Devices", "News & Insights" repeated, Home headline contains a zero-width space ("Pha​rmaceutical", "Health​care").
- **Careers page repeats the same job** ("Quality Control Analyst") six times.
- **Org chart delivered as a PNG** (`DallahOrgChart1.png`, 400 KB) with no text alternative.

### Low
- 17 images have an empty `alt`; heading levels jump (h2 to h6) on the homepage.
- Footer is the only place with contact details; the header has no CTA.
- Title tags are just the page name ("Home"); no meta descriptions were found in the HTML I read.
- Console shows 1 error on load (not investigated).

## 4. What to keep
- Strong credibility content: SFDA-GMP, FDA, cGMP, Vision 2030, B. Braun / SOOFT / JPM partners, nationwide distribution.
- The factory photo, flag and skyline hero imagery.
- Georgia-plus-sans pairing is a reasonable base; the redesign refines rather than replaces it.

## 5. Redesign direction
Green-and-orange pharma brand, but calmer and more clinical: green as the structural colour, orange limited to accents that pass contrast (on green, or as a darker shade on white), a consistent section rhythm, real content visible without scroll animation, and optimized media. See `../design-system/BRAND.md`.
