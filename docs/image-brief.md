# Image brief for «مصري أصيل» (Masry Aseel)

This brief is for the AI image generator (Codex / ChatGPT). Read all of it before you generate anything.

---

## 1. What the project is

- **«مصري أصيل» (Masry Aseel, "a genuine Egyptian")** is an Arabic-only (RTL) website for kids aged 8–12 about **traditional Egyptian handcrafts first, then Egyptian antiquities**.
- **Who made it:** **Youssef Waleed**, a young Egyptian content creator (around 9–12 years old). He is the ambassador of the National Council for Childhood and Motherhood and of the presidential initiative «اتكلم عربي».
- **Where his videos come in:** each topic page embeds one of his short videos, where he visits a real workshop.
- **What it's for:** an entry in **مسابقة المبدع الصغير** (Ministry of Culture, Egypt), track «الهوية المصرية والتراث». The judges are Egyptian, the audience is children.
- **Competition rules that matter here:**
  - Youssef builds the site himself, with guidance.
  - Any AI-generated material must be credited.
  - Other people's intellectual property must be respected.
- **Tech:** plain HTML/CSS/JS in `public/`, plus a small Flask chatbot (`app.py`).

### Where the images go
| Page | File | Current image |
|---|---|---|
| Home | `public/index.html` | Logo in a red sunburst hero, then a grid of craft "station" cards, then an antiquities grid |
| Craft list | `public/crafts.html` | Same cards |
| 6 craft pages | `khayamiya.html` `carpet.html` `pottery.html` `copper.html` `arabesque.html` `alabaster.html` | A small icon in a coloured header strip |
| 3 heritage pages | `luxor.html` `months.html` `pyramids.html` | Same |
| Stamps page | `creator.html` | A round dashed "stamp" per topic, with the icon inside |
| Chatbot page and floating button on every page | `horus.html` | The mascot **«حورس الصغير» (Little Horus)** |

**Right now every picture except the logo is a simple placeholder SVG** in `public/images/icons/` and `public/images/horus.svg`. We want to replace them with real, beautiful, consistent artwork.

---

## 2. Art style: match the logo

Look at **`public/images/logo.webp`** and at the mockup **`docs/design-mockup.webp`**. The logo sets the style for everything:

- **Era:** a retro, mid-century Egyptian poster look, like a vintage Egyptian travel or cinema poster.
- **Linework and texture:** bold navy outlines, flat colour shapes with light halftone and print texture, a slightly worn paper feel.
- **Khayamiya patterns:** the tentmaker appliqué patterns (8-point stars, diamonds, rosettes) appear as decoration. Use them in backgrounds and borders, not on every surface.
- **Feel:** warm, friendly, bright, made for kids, but never babyish.

**Palette (use these colours, keep them dominant):**

| Name | Hex |
|---|---|
| Red | `#A51C24` (dark `#8A161D`) |
| Teal | `#1E8C8A` |
| Navy (outlines and text) | `#1F2F4F` |
| Cream / papyrus | `#F6EBD3` |
| Mustard yellow | `#F2B33D` |
| Craft extras (sparingly) | terracotta `#C0583A`, copper `#C77B30`, wood `#8B5A2B`, magenta `#C2185B` |

**Hard rules:**
1. **No text, letters or numbers inside the images.** The site writes all text in Arabic with real fonts, and AI-drawn Arabic comes out broken.
2. **No real people's faces or likenesses.** Do not draw Youssef or any identifiable person. Hands at work, or small simple silhouettes seen from behind, are fine.
3. **Original artwork only.** Don't copy existing artworks, photos, logos or brands (no TikTok or Facebook logos, no museum photos).
4. **Cultural accuracy matters:** the judges are Egyptian. Notes for each craft are below. When unsure, keep it simple rather than wrong.
5. **One consistent style across the whole set.** It must look like one illustrator drew everything.
6. **Kid-safe:** nothing scary, no weapons, no mummies with gore.

---

## 3. What to make

Save everything in a **new folder `public/images/generated/`** with exactly these names. Do **not** delete or overwrite the existing files.

### A) Card illustrations: 9 images
- **Size:** 1200 × 800 (3:2), full-bleed background, **WebP** (quality ~85, under 250 KB) or PNG.
- **Framing:** each card crops to roughly 2:1, so keep the main subject inside the **middle 60%**, with nothing important at the top or bottom edges.

| File | Topic | What to show (accuracy notes) |
|---|---|---|
| `cards/khayamiya.webp` | الخيامية (tentmaker appliqué) | Hands sewing coloured fabric pieces onto a big cotton panel with needle and thread. Panels with geometric stars and lotus hang on the walls of the **covered Khayamiya street near Bab Zuweila, Cairo**. Bright reds, blues, greens and yellows. |
| `cards/carpet.webp` | السجاد اليدوي (handwoven carpets and tapestry) | An upright wooden **handloom** with a colourful wool tapestry being woven, showing trees, birds and village life in the naïve style of the **Harraniya / Wissa Wassef** weavers. Mud-brick domed architecture behind it. Balls of naturally dyed wool. |
| `cards/pottery.webp` | الفخار (pottery) | Hands shaping clay on a **potter's wheel (الدولاب)**. Finished **qulla** water jugs, a big **zir** and plates drying in the sun. Round brick kilns of a **potters' village (قرية الفواخير, Old Cairo)**. Terracotta tones. |
| `cards/copper.webp` | النقش على النحاس (copper engraving) | A round **copper tray** with geometric and floral engraving. A small hammer and a chisel/engraving pen beside it. Lanterns and copper pots in a **Khan el-Khalili** workshop. Warm copper and gold. |
| `cards/arabesque.webp` | الأرابيسك (woodwork / mashrabiya) | A **mashrabiya** window of turned wooden beads in a lattice, with sunlight making patterned shadows. A small box inlaid with **mother-of-pearl** in front. Old Cairo house atmosphere, like **Bayt al-Suhaymi**. |
| `cards/alabaster.webp` | الألباستر (alabaster) | A **translucent alabaster vase or lamp glowing** from inside, with honey-white stone. Simple hand tools and stone dust. **Luxor West Bank** desert hills in the background. |
| `cards/luxor.webp` | آثار الأقصر (Luxor) | The huge papyrus-style columns of **Karnak** and the **Avenue of Sphinxes**, with the Nile and a felucca at sunset. Majestic but friendly. |
| `cards/months.webp` | الشهور المصرية (Egyptian / Coptic calendar) | The **three ancient Egyptian seasons** in one scene: Nile flood (water), planting (green fields and a farmer), harvest (golden wheat). The sun, and the star Sirius in a twilight sky. No numbers or letters. |
| `cards/pyramids.webp` | الأهرامات (Giza pyramids) | The **Giza pyramids and the Sphinx**, with a camel and desert. Show the stone blocks so it feels "how were they built?". |

### B) Icons: 9 images
- **Size:** 512 × 512, **transparent PNG**.
- **Readability:** one simple object, thick navy outline, has to read clearly at **64 px**.
- **Where they're used:** in page headers and inside the round stamps.

| File | Object |
|---|---|
| `icons/khayamiya.png` | A folded khayamiya fabric panel with an 8-point star |
| `icons/carpet.png` | A small handwoven rug with fringe |
| `icons/pottery.png` | A qulla water jug |
| `icons/copper.png` | An engraved copper tray |
| `icons/arabesque.png` | A mashrabiya window |
| `icons/alabaster.png` | A glowing alabaster vase |
| `icons/luxor.png` | Temple columns |
| `icons/months.png` | A sun, water waves and a wheat ear (the 3 seasons) in a circle |
| `icons/pyramids.png` | Three pyramids |

### C) The mascot «حورس الصغير» (Little Horus): the most important one
- **Who he is:** the friendly AI guide who answers kids' questions about crafts and heritage.
- **Character:** a cute **baby falcon chick**, round body, big friendly eyes. He has the **Eye of Horus marking** under one eye, a small **nemes headdress** with navy and gold stripes, and a small **usekh collar** in teal and gold. Kind, curious and a bit playful. Same outline style as the logo.
- **Files:** transparent PNG, 800 × 800, same character in every pose.

| File | Pose |
|---|---|
| `horus/horus-wave.png` | Waving hello. This is the main one. |
| `horus/horus-think.png` | Thinking, wing on chin, used while he "thinks" in the chat |
| `horus/horus-cheer.png` | Cheering with both wings up, for winning a stamp |
| `horus/horus-avatar.png` | Head and shoulders in a cream circle, 256 × 256, for the floating chat button |

### D) Stamps (seals): 9 images
- **Size:** 400 × 400, **transparent PNG**.
- **Look:** a round **ink stamp / passport seal**: a double ring border with small khayamiya star dots around it and the topic's icon in the middle. Slightly worn ink texture, one main colour per stamp (red, teal or navy). **No text.**
- **Names:** `stamps/khayamiya.png`, `stamps/carpet.png`, `stamps/pottery.png`, `stamps/copper.png`, `stamps/arabesque.png`, `stamps/alabaster.png`, `stamps/luxor.png`, `stamps/months.png`, `stamps/pyramids.png`.

### E) Optional, if there's time
`social-share.webp` at 1200 × 630: a khayamiya-pattern background with Little Horus and craft objects, and empty space on the right for the logo. No text.

---

## 4. Order of work
1. **Make 4 style samples first:** `horus/horus-wave.png`, `cards/pottery.webp`, `icons/pottery.png`, `stamps/pottery.png`. **Show them to the user and wait for approval** before making the rest, so the whole set gets one approved style.
2. Then the rest of the mascot poses, then the cards, icons and stamps.
3. **Don't edit any HTML, CSS or JS files.** The pages are generated, and Claude will wire the new images in afterwards. Only add image files and the credits file below.

## 5. Credits (required by the competition)
Create **`docs/image-credits.md`** with one row per image: file name, the tool or model used (e.g. "ChatGPT / gpt-image"), date, and the prompt you used. The About page will credit AI-generated images from this file.
