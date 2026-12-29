# DESIGN.md · Jimmy Inman for Mayor

The site's design rules. Tokens live in `src/styles.css` (`@theme`); pages use the token names, never raw values.
Direction: steady, local and civic. Navy and gold from the yard sign, cream paper, real photos of Jimmy in Covington.
These rules come from the site as built and a design and accessibility review (Dec 2026), not from comparing other sites.

## Color

| Token | Value | Role |
| --- | --- | --- |
| `navy` | #001333 | Header, page bands, footer, primary text on light, focus outline on light |
| `navy-deep` | #000814 | Election bar, phone menu, fields on navy |
| `ink` | #162033 | Body text (15.9:1 on paper) |
| `gold` | #c5a46e | Primary button fill, accents, text and focus outline on navy (7.8:1). Never text on light: 2.3:1 |
| `gold-deep` | #7a5f22 | Small gold text on light (kickers, labels): 5.3:1+ |
| `gold-light` | #edcb92 | Small gold text on navy |
| `paper` | #fffcf7 | Page background |
| `cream` | #f6f1e7 | Cards, stat strip, form panels |
| `muted` | #5c6573 | Secondary text (5.2:1 on cream) |
| `line` | #e4dccb | Dividers and card edges only. Decorative: never the only edge of something people use |
| `field` | #857f71 | Edges of form fields and choice chips (3.5:1+ on paper and cream) |

Errors use `red-800` on light and `gold` on navy.

## Typography

- **Page titles (h1):** Fraunces serif, regular weight, 48 to 60 px. Every page uses this, on the navy band or on paper.
  The one exception is the homepage name lockup ("JIMMY INMAN / for Mayor"), condensed italic capitals to echo the
  yard sign and logo.
- **Section openers (big h2 that start a full-width section):** Fraunces serif, regular, 36 to 48 px.
- **Component headings (cards, steps, forms, list items, h3):** Barlow Condensed bold, 24 to 36 px.
- **Kickers and labels:** Source Sans 3, 13 px bold capitals, 0.12em tracking, `gold-deep` on light.
- **Body:** Source Sans 3, 16 to 18 px, line height 1.6, lines under 75 characters.

## Spacing and layout

- Content width: `max-w-6xl` (1152 px) with 20 px side padding on phones and 32 px from `sm` up. Jimmy's Record
  matches it (1088 px content).
- Section spacing: 48 to 64 px top and bottom. Tailwind's 4 px scale for everything else.

## Shape

- Radius: 8 px buttons and fields, 16 px cards, full round for chips and pins. No drop shadows except map pins.

## Components

- **Buttons:** `btn-primary` (gold, the main ask), `btn-navy` (second ask), `btn-outline` and `btn-outline-light`
  (quiet). At most two filled buttons in a group; anything after them is a text link.
- **Focus:** a 2 px outline, 2 px offset: navy on light, gold inside navy areas (handled in `styles.css`).
- **Fields:** `.field`, 48 px tall, `field` border, navy border on focus. Every field has a visible label;
  optional fields say "(optional)".
- **Links in text:** navy with a gold underline.
- **Tap targets:** 44 px or larger, including map pins (their hit area is padded).
- **Motion:** no ticking seconds or autoplay. Countdowns update once a minute at most.

## Imagery and icons

- Real photos of Jimmy in Covington, served as WebP at display size. Every photo has alt text that says who and where.
- Icons: Lucide, 1.5 px stroke, `aria-hidden`. Issues without a photo use the drawn tile: icon over a faint
  Covington street map, with a short place line.
