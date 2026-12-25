# Image brief 2: «الأسطى» and the craft tools

A follow-up to `docs/image-brief.md`. **The same art style, palette and hard rules apply** (section 2 of that file): bold navy `#1F2F4F` outlines, flat ink colours, light print texture, no text or numbers inside images, no real people's likenesses, original artwork only, kid-safe, one consistent illustrator's hand.

## What changed in the project
The site's helper character is no longer «حورس الصغير» (the falcon). It is now **«الأسطى» (El-Osta)**, the respected Egyptian word for a **master craftsman**, because the site is about handcrafts first. Every craft page also gets a new "tools" section, and each tool needs its own picture.

## Rules for every file
- Do **not** delete or overwrite any existing file, except the two cards in part C.
- Do **not** edit any HTML, CSS, JS or Python. Only create images and update the credits file.
- Transparent PNGs must have real transparency (alpha), with no background box and no drop shadow.
- Add one row per image to `docs/image-credits.md`, in the same table format.

---

## A) «الأسطى», the mascot: 4 images, folder `public/images/generated/osta/`

**Character:** a warm, funny, **invented cartoon** Egyptian master craftsman, about 60, like everyone's favourite grandfather in an old Cairo workshop. He must not resemble any real person or actor.
- Round friendly face, big smile, rosy cheeks, thick grey-white moustache, bushy eyebrows, kind eyes.
- White knitted skullcap (taqiyah), with a pencil tucked behind one ear.
- Cream galabeya with rolled-up sleeves, under a **teal work apron** with a mustard-and-red khayamiya star on the chest pocket. A small wooden hammer handle sticks out of the pocket.
- Chunky, simple mascot proportions (big head, short body), readable at 60 px.
- No cigarette, no religious symbols, nothing that mocks him. He is dignified and lovable.

| File | Size | Pose |
|---|---|---|
| `osta-wave.png` | 1024×1024, transparent | Full body, waving hello |
| `osta-think.png` | 1024×1024, transparent | Full body, hand on chin, looking up |
| `osta-cheer.png` | 1024×1024, transparent | Full body, both arms up, celebrating, a few small khayamiya stars around him |
| `osta-avatar.png` | 512×512, transparent outside a **round** badge | Head and shoulders in a teal circle with a mustard ring |

Make `osta-wave.png` first and use it as the reference for the other three, so he is clearly the same man.

---

## B) Tool pictures: 29 images, folder `public/images/generated/tools/`

**Each one:** 1024×1024, transparent PNG, **one object only**, centred, filling about 80% of the frame, in the same style as `public/images/generated/icons/`. No hands, no people, no scene. A child must recognise it at 110 px.

**Khayamiya (tentmaker appliqué)**
- `pricked-paper.png`: a sheet of brown paper with an 8-point star design made of tiny pricked dots
- `charcoal-pouch.png`: a small tied cloth pouch of black charcoal powder, with a little powder beside it
- `scissors.png`: large old-style tailor's scissors
- `needle.png`: a sewing needle threaded with red thread, next to a small wooden spool
- `thimble.png`: a metal sewing thimble

**Handwoven carpet and tapestry**
- `loom.png`: a simple upright wooden loom with stretched cream warp threads and a few finished colourful rows at the bottom
- `wool.png`: three balls of wool: red, mustard, teal
- `beater-comb.png`: a short-handled weaver's beating comb with thick teeth
- `dye-pot.png`: a copper pot of red dye with a skein of wool hanging over the edge and a green plant sprig

**Pottery**
- `clay.png`: a lump of wet brown clay
- `wheel.png`: a traditional wooden potter's kick wheel (small round top, vertical shaft, big lower flywheel), with a small pot on top
- `wire.png`: a clay-cutting wire with a small wooden handle at each end
- `sponge.png`: a natural sponge beside a small bowl of water
- `kiln.png`: a domed mud-brick kiln with an orange glow in its opening

**Copper engraving**
- `copper-tray.png`: a plain round copper tray, not engraved yet
- `hammer.png`: a small engraver's hammer with a wooden handle
- `chisel.png`: a slim steel engraving chisel, like a metal pencil
- `compass.png`: a metal drawing compass (for circles)
- `polish-cloth.png`: a folded soft cloth beside a small shiny copper bowl

**Arabesque and mashrabiya**
- `wood.png`: a few short wooden rods and one plank
- `lathe.png`: a small traditional wood-turning lathe with a turned wooden bead piece on it
- `wood-chisel.png`: a wood-carving chisel with a wooden handle
- `saw.png`: a hand saw
- `mother-of-pearl.png`: an open shell with a few small shimmering diamond and triangle inlay pieces

**Alabaster**
- `alabaster-stone.png`: a rough block of cream alabaster with honey-coloured bands
- `stone-hammer.png`: a stonemason's hammer with a heavy blunt metal head
- `stone-chisel.png`: a thick, flat stone chisel
- `file.png`: a long metal file (rasp) with a wooden handle
- `sandpaper.png`: a curled sheet of sandpaper

---

## C) Redo two cards

`public/images/generated/cards/khayamiya.webp` and `copper.webp` have **blank cream strips at the top and bottom**. Remake both with the same subject and style as now, but **full-bleed**: the scene must reach all four edges. 1200×800, WebP, under 250 KB. Overwrite only these two files.

---

## When finished
Check that all 35 files exist with the exact names above, then reply with the list.
