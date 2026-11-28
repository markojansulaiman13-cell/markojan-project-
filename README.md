# MARKOJAN PROJECT — Homepage Design System & Native FigCraft Prototype

**Brand:** MARKOJAN PROJECT  
**Tagline:** *One mind. Endless ideas.*  
**Contact:** `markojansulaiman13@gmail.com`  
**Deliverable:** Native editable FigCraft design & interactive prototype (Desktop `1440px` + Mobile `390px` + 13 Interactive Component Sets · `90` verified interactions)

---

## Homepage Previews

| Desktop (`1440 × 7091 px`) | Mobile (`390 × 6107 px`) |
| :---: | :---: |
| <a href="./previews/desktop.png"><img src="./previews/desktop.png" alt="MARKOJAN PROJECT Desktop Homepage Preview" width="520" /></a> | <a href="./previews/mobile.png"><img src="./previews/mobile.png" alt="MARKOJAN PROJECT Mobile Homepage Preview" width="220" /></a> |

> **Quick Links:**
> - Editable FigCraft Source: [`figcraft/MARKOJAN PROJECT.figcraft`](./figcraft/MARKOJAN%20PROJECT.figcraft)
> - Full Motion & Prototype Spec: [`INTERACTIONS.md`](./INTERACTIONS.md)
> - Full-Resolution Previews: [`previews/desktop.png`](./previews/desktop.png) · [`previews/mobile.png`](./previews/mobile.png)

---

## Project Structure & Verified Asset Inventory

All generated visual assets and client/brand media files are preserved intact in the workspace:

```text
MARKOJAN PROJECT/
├── PROFILE MARKOJAN/
│   └── PP Ojan.png                               # Founder portrait source
├── VIDEO ASSET/
│   └── Creating_3D_metallic_logo_297d2172_1080p.mp4
├── ICON SERVICE/                                 # Chrome 3D service artwork (01–04)
│   ├── Creative Development.png                  # 01 · Creative Development 3D chrome target
│   ├── Branding.png                              # 02 · Branding 3D chrome stylus & document
│   ├── Digital Experiences.png                   # 03 · Digital Experiences 3D chrome asterisk
│   └── AI PRODUCT INTELEGENT.png                 # 04 · AI Product Intelligent 3D chrome brain-chip
├── PANAOIL PROJECT/                              # PanaOIL branding, campaign & workshop visuals (3 files)
├── BARDAHL PROJECT/                              # Bardahl motorsport, outlet & POS visuals (4 files)
├── REFERENCE/
│   ├── Logo Markojan.png                         # Official MARKOJAN PROJECT monogram
│   ├── Screen Recording.mov                      # Reference motion recording (local only; >100 MB ignored in .gitignore)
│   └── Screenshot 2026-11-25 *.png               # Desktop layout references
├── assets/                                       # Preserved generated & processed studio assets (12 files)
│   ├── hero-editorial.png                        # Clean, effect-free studio portrait crop of PP Ojan.png (860×860)
│   ├── logo-markojan-navy.png                    # Monogram tinted #081740
│   ├── logo-markojan-cobalt.png                  # Monogram tinted #0044CC
│   ├── logo-markojan-white.png                   # Monogram tinted #FFFFFF
│   ├── logo-markojan-lime.png                    # Monogram tinted #B8FF00
│   ├── video-3d-logo-poster.png                  # 1080p poster frame from 3D metallic logo video
│   ├── service-dev.png                           # Preserved generated 3D cobalt prism sculpture
│   ├── service-branding.png                      # 3D navy monolith & lime ring (Solis Intelligence visual)
│   ├── team-01-director.png                      # Preserved Persona 01 portrait asset
│   ├── team-02-developer.png                     # Preserved Persona 02 portrait asset
│   ├── team-03-brand.png                         # Preserved Persona 03 portrait asset
│   └── team-04-ai.png                            # Preserved Persona 04 portrait asset
├── figcraft/
│   └── MARKOJAN PROJECT.figcraft                 # Complete native, editable FigCraft document (90 verified interactions, 0 broken links)
├── previews/
│   ├── desktop.png                               # Full-page desktop export (1440 × 7091 px)
│   └── mobile.png                                # Full-page mobile export (390 × 6107 px)
├── README.md                                     # Design system, architecture & asset inventory
└── INTERACTIONS.md                               # Full prototype & web motion handoff specification
```

---

## Brand Identity & Visual System

### Color Tokens (Native FigCraft Paint Styles)
| Style Token | Hex | Role |
|---|---|---|
| `Brand/Off-White` | `#F7F7F5` | Primary editorial page canvas |
| `Brand/Flat-White` | `#FFFFFF` | Secondary sections, cards, tag pills |
| `Brand/Midnight-Cobalt` | `#081740` | Primary display ink, dark architectural bands, showcase panels, CTA hover fill, mobile footer |
| `Brand/Royal-Cobalt` | `#0044CC` | Primary CTAs, eyebrows, active underlines, action circles, hover accents |
| `Brand/Acid-Lime` | `#B8FF00` | Oversized kinetic marquee band, live status dots, `©` badge, video play control, hover highlight ink/circles |
| `Neutral/Slate-Body` | `#4B556B` | Long-form body copy & secondary metadata |
| `Neutral/Muted-Ink` | `#8E97AB` | Inactive service titles, blog dates, partner marks |
| `Neutral/Hairline` | `#E2E5EC` | Editorial dividers & subtle card borders |

### Typography
- **Display & UI Family:** `Inter` (`Black`, `Bold`, `SemiBold`, `Medium`, `Regular`)
- **Hierarchy:** Oversized `MARKOJAN ©` hero/footer display wordmarks, `104px` Black Desktop / `46px` Black Mobile kinetic marquee type, scroll-reveal manifesto headlines, and crisp `13px–16px` editorial body text.

---

## FigCraft Document Architecture

### Page 1 — `Homepage — Desktop & Mobile`
Contains two registered prototype flows (`Desktop Homepage (1440px)` and `Mobile Homepage (390px)`), configured at `1440 × 900` (`responsive: false`) so desktop scrolling renders at 1:1 width without layout compression.

1. **01 · Navigation** — `Logo Markojan` lockup, centered interactive `→ Book A Call` hover CTA, interactive hover nav links (`Work`, `Services`, `Blog`) with smooth `scrollTo` anchors, and minimalist 2-line menu icon.
2. **02 · Hero** — Asymmetric Swiss editorial grid featuring the styled founder portrait (`PROFILE MARKOJAN/PP Ojan.png`), availability pill (`ONE MIND · ENDLESS IDEAS · Q2 2026`), studio statement, interactive hover CTAs (`Get In Touch →`, `Selected Work ↓`), and oversized `MARKOJAN ©` display wordmark.
3. **03 · Partner Marquee Strip** — Horizontal studio collaborations strip (desktop).
4. **04 · About Introduction (`// ABOUT`)** — Scroll-scrubbed opacity reveal headline (*"Creative thinking. Digital impact."*), full-bleed 16:9 **3D Metallic Logo Video Showcase** (`VIDEO ASSET/Creating_3D_metallic_logo_297d2172_1080p.mp4`) with Acid Lime `▶` control button, Jakarta bio copy, and interactive `→ Explore Capabilities` CTA.
5. **05 · Services & Expertise (`01–04`)** — Embedded live **4-Variant Interactive Component Instance** (`Services Interactive Stage (Desktop)` and `(Mobile)`) featuring chrome 3D artwork from `ICON SERVICE/`. Hovering (`mouseEnter` on Desktop) or clicking (`onClick` on Desktop & Mobile) switches artwork, bold active title, Royal Cobalt progress bar, and description in place.
6. **06 · Large Animated Typography Marquee** — Embedded live **2-Variant Looping Animated Marquee Component** (`Animated Marquee (Desktop)` `1440 × 180px` & `(Mobile)` `390 × 96px`) on full-bleed **Acid Lime (`#B8FF00`)** with oversized `104px` / `46px` `#081740` display type and navy `Logo Markojan` dividers (`ONE MIND [M!] ENDLESS IDEAS [M!]`).
7. **07 · Selected Work** — Three unified Solis-style editorial split showcase cards with interactive hover `↗` circular action buttons and interactive hover project titles:
   - **01 · PanaOIL Indonesia** (`PANAOIL PROJECT/f66dba14-336d-46a5-8310-b16043d4bb04.png`)
   - **02 · Bardahl Indonesia** (`BARDAHL PROJECT/Gemini_Generated_Image_aajiq7aajiq7aaji.jpg`)
   - **03 · Solis Intelligence** (`assets/service-branding.png`, concept project)
8. **08 · Blog (`// BLOG`)** — Editorial journal section (*"Exploring the world of creative design"*) with interactive `→ View More Blog` hover CTA and 3 article cards with hover-reactive titles and real PanaOIL, Bardahl, and 3D Metallic Logo cover visuals.
9. **09–10 · Closing Kinetic Banner & Footer** — Dark `#081740` closing banner (`START A PROJECT [M!] MARKOJAN PROJECT`), 4-column footer with newsletter pill, `MARKOJANSULAIMAN13@GMAIL.COM`, `ABOUT` nav link, native editable SVG vector social icon buttons (**LinkedIn**, **Instagram**, **GitHub**, **Threads**) on both Desktop & Mobile, and oversized `MARKOJAN ©` wordmark.

### Page 2 — `Interactive Services Prototype` (Component & State Library)
Houses all **13 master interactive Component Sets** + 4 standalone full-frame Services prototype artboards:
- `Services Interactive Stage (Desktop)` (4 variants: `01`–`04`, `onClick` + `mouseEnter`)
- `Services Interactive Stage (Mobile)` (4 variants: `01`–`04`, `onClick`)
- `Animated Marquee (Desktop)` (2 variants: `Phase=Start` ↔ `Phase=Scroll`, seamless `1ms afterDelay` loop)
- `Animated Marquee (Mobile)` (2 variants: `Phase=Start` ↔ `Phase=Scroll`, seamless `1ms afterDelay` loop)
- `Animated Closing Marquee (Desktop)` (2 variants: `Phase=Start` ↔ `Phase=Scroll`, `#081740` closing banner seamless `1ms afterDelay` loop)
- `Nav Link (Hover)` (`State=Default` ↔ `State=Hover`, bound `Label` property, dynamic hug width)
- `Nav CTA — Book A Call (Hover)` (`State=Default` ↔ `State=Hover`)
- `Primary Pill CTA (Hover)` (`State=Default` ↔ `State=Hover`, bound `Label` property)
- `Secondary Link CTA (Hover)` (`State=Default` ↔ `State=Hover`)
- `Project Action Circle (Hover)` (`State=Default` ↔ `State=Hover`)
- `Project Title Link (Hover)` (`State=Default` ↔ `State=Hover`, bound `Title` property, dynamic hug width)
- `Blog Title Link (Hover)` (`State=Default` ↔ `State=Hover`, bound `Title` property)
- `Send Email Button (Hover)` (`State=Default` ↔ `State=Hover`, `#0044CC → #B8FF00`)

---

## Testing the Prototype in FigCraft

1. Open `figcraft/MARKOJAN PROJECT.figcraft` in **FigCraft**.
2. On Page 1 (`Homepage — Desktop & Mobile`), press **`Alt+Cmd+Enter`** (Present) or **`Shift+Space`** (Live Preview).
3. Switch between the **`Desktop Homepage (1440px)`** and **`Mobile Homepage (390px)`** flows in the prototype flow switcher.
4. For full motion & interaction specifications (including web-only scroll & cursor effects), see [`INTERACTIONS.md`](./INTERACTIONS.md).
