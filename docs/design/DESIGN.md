# BriefReady design files

Use this folder when you build the screens. Open a picture in `screens/`, then copy the look.
The build order is in `docs/PLAN.md`.

## What is here

| Folder or file | What it is |
|---|---|
| `screens/web/` | 10 web screens, 1440 wide, saved at double size |
| `screens/mobile/` | 9 phone screens, 390 wide, saved at double size |
| `html/` | The same screens as HTML. Open one in Chrome and use Inspect to read exact sizes, gaps and colours |
| `theme.css` | Colours, fonts, shadow and text styles for Tailwind 4. Copy into `app/globals.css` below `@import "tailwindcss";` |
| `logo/` | Logo in black, white and gold, and the app icon |
| `marks/` | The three marks: confirmed (full), unclear (half), missing (empty) |
| `icons/` | All icons used (Lucide). They take the text colour |

The HTML is only for looking and measuring. Do not paste it into the site. Build real React components.

## Screens and plan steps

| Screen | Plan step |
|---|---|
| 01 Main page | 3 |
| 02 Reading page | 6 |
| 03 Brief page | 7 and 8 |
| 04 Send email | 9 (and 11 for "Send email") |
| 05 Send WhatsApp | 9 |
| 06 Send Japanese | **15, Round 3** |
| 07 Connect Gmail | 11 |
| 08 Add answer | 8 |
| 09 Email sent | 11. The "client replies" box is **step 14, Round 3** |
| 10 My briefs (web only) | 10 |

In Round 2, leave out the "Write in" menu and the reply box.

## Rules of the look

- **Black** = the client's message. **White** = our brief. **Gold** = the client's own words.
- Gold text: `gold` on black, `gold-deep` on white. Never `gold` text on white, it is too hard to read.
- Main buttons are flat on the left and round on the right. Second buttons are square with 6px corners.
- Headings use Urbanist. Everything else uses Figtree. Japanese and Chinese use Noto Sans, Hindi and Marathi use Noto Sans Devanagari.
- Button height 52px, small button 40px (44px on phones). Input text is 16px.
- Page side space: 64px on web, 24px on phone.
- Pop-ups: a box in the middle on web, a sheet from the bottom on phone. Open in about 250ms, close in 200ms, with `--ease-out-strong`.
- A pressed button shrinks a little: `scale(0.97)`, 160ms.
- Phone bottom bar stays on screen. Add `padding-bottom: env(safe-area-inset-bottom)`.

## In the plan but not drawn yet

Build these in the same style:

1. The **reason** line on unclear rows ("Modern can mean many styles.")
2. **Can start / Must wait** on the work checklist. The design calls this list "Deliverables"
3. The **Open in Gmail** button. Put it beside "Open in my email app"
4. "Edited by you" and "Added by you" labels
5. The "Not used" list of sentences
6. Error messages, the empty My briefs page, My briefs on phone, and the PDF page

The PDF attachment on the email screen is not in the plan. Leave it out in Round 2.
