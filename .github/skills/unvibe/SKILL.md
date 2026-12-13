---
name: unvibe
description: Design or audit websites/apps so they look like their own brand, not AI-built. Use whenever building, redesigning or reviewing any website, landing page, portfolio or UI. By Koladele Olaitan (@publikphigor).
---

# Unvibe: make an AI-built website stop looking AI-built

Two modes: **build** (design with the rules from the start) or **audit** (list every problem as `where — rule — fix`, then fix them).

Order of authority: **the person's brief > the 11 house rules > the design principles > the finish defaults.**

## Before you design anything

1. Write one line that defines quality for this project, e.g. "reads like a printed festival programme and works one-handed in a crowd." Use it to settle trade-offs.
2. List what the site must do and who visits it. Cut, merge and rename until every section has one job.
3. Pick the look from the subject, not from habit: faces, colours, density, corner radii, grid and motion personality.

## The 11 house rules

1. **No pills with middots.** No `Label · Label · Label` chips or badge rows joined with `·` or `•`. Metadata goes in running text, a caption, a table row or a margin note.
2. **No eyebrow text.** No small uppercase, letter-spaced label above a heading. The heading stands on its own.
3. **Creative in-text highlighting.** Not just bold, a coloured word, a yellow marker, a plain underline or gradient text. Tie it to the project's idea (proofreader's mark, typeface change, hand-drawn circle, annotation). One idea per site, used sparingly.
4. **No thick vertical borders on random things.** No 3–6px left border on cards, quotes, alerts or list items. Quotes get typographic treatment.
5. **Avoid unnecessary horizontal lines.** No `<hr>` or border between every section or list item. Separate with space, type size and background changes. Keep a line only when it does a job (table, form field, ledger).
6. **No common or grotesque fonts.** Avoid Inter, Roboto, Poppins, Montserrat, Open Sans, Lato, Archivo, DM Sans, Manrope, Plus Jakarta Sans, Space Grotesk, any "Grotesk", Geist, Funnel, and Instrument Serif, Playfair Display, Fraunces. Choose faces with character, say in one line why. Self-host fonts, `font-display: swap`, preload the display face.
7. **Cool palettes that pass WCAG.** Avoid warm grounds and accents (beige, cream, sand, amber, terracotta, orange-brown). Every text/background pair meets WCAG 2.2 AA: 4.5:1 body, 3:1 large text (24px+, or 18.66px+ bold), 3:1 for UI parts and focus rings. Calculate ratios; never eyeball.
8. **No gradients.** No gradient backgrounds, text, borders or glowing blobs. Text over a photo gets a flat scrim, solid panel or calmer crop.
9. **Subtle animation.** 150–400ms, eased, ≤16px movement, opacity and transform only. No bouncing, parallax or endlessly pulsing dots. `prefers-reduced-motion: reduce` removes movement.
10. **No numbering for decoration.** No `01 / 02 / 03` on sections, cards or features. Real sequences (legal clauses, recipe steps) may keep numbers.
11. **Restrained primary colour.** Brand colour marks the one action or idea that matters. Headings, icons, borders and links are not all the brand colour; most of the page is neutral.

## Other tells to remove

- The template page: centred hero, two buttons, "trusted by" logo row, three icon cards, testimonial carousel, pricing table with "Most popular" badge. Rethink layout from the content.
- Emoji as icons, sparkle ✨ for "AI", glassmorphism, big soft shadows everywhere, rounded-2xl on every box.
- Every card the same size in a 3-up grid. Vary rhythm and scale.
- Decoration with no job: floating blobs, random shapes, unrelated stock illustrations.
- Purple-to-blue anything. Dark mode with neon accents by default.
- Copy tells: "Unlock", "Empower", "Seamless", "Elevate", "Supercharge", "Revolutionise", "In today's fast-paced world", "Whether you're X or Y", three-part slogans ("Fast. Simple. Secure."), em-dash-stitched sentences, self-praise ("premium", "world-class", "cutting-edge"). Show quality, never claim it.

## Ten-second audit table

| You see | Do this instead |
|---|---|
| Small uppercase label over every heading | Delete it; make the heading say it |
| `Fast · Secure · Simple` pill chips | One specific sentence |
| Purple/blue gradient hero with glow blob | One flat brand colour, or a photo |
| Inter or Poppins everywhere | A face picked for the subject |
| Three identical icon cards | Group by meaning; vary size; real images |
| Thick coloured left border on cards | Space and type separate |
| `01 02 03` on sections | Let layout order things |
| Everything fades up on scroll | Animate only what shows a change |
| Sparkle icons for AI features | Show what the feature does |
| "Unlock the power of…" | Say what it does, with a number |
| A line between every section | Space and background changes |
| Light grey text on white | Check 4.5:1 |

## Design principles

- **Purpose.** Safe, understandable, task done, then beauty.
- **Wayfinding.** Every page answers: Where am I? What can I do? Where can I go? What will I find there? How do I get back? Page titles name the place; current nav item has `aria-current`; the way back is always visible.
- **Navigation.** Nav goes to places; actions get buttons. Labels say where they lead. Familiar icons for familiar ideas.
- **Content.** Titled sections per content type. Show the useful 20% first, keep the rest one step away, never hide what people would pick. Test lists/grids/tables with the longest title, two items and two hundred.
- **Hierarchy.** One visual anchor; squint test.
- **Feedback.** Show status, confirm completion, warn before loss, prevent errors, explain errors next to the problem with the fix.
- **Consistency.** Same thing, same look, word, place. Bold in art direction, type, layout, motion; conventional in controls, icons, labels, navigation.
- **Affordance.** Clickable looks clickable; non-clickable doesn't.
- **Craft.** Every value defensible. 404, empty states, footer and share image get hero-level care.

## The finish standard (define once as CSS custom-property tokens)

**Type.** One `rem` scale. Body ≥16px (17–18 better); nothing to read under 12px. Line height: body 1.45–1.5, headings 1.05–1.2, display 1.0. Tight tracking on big sizes. Measure 45–75ch (`max-width: 65ch`). `text-wrap: balance` headings, `pretty` paragraphs. Two weights per screen, two families max. `tabular-nums` for aligned digits. Real quotes/apostrophes (“ ” ’).

**Spacing and layout.** Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Inside-group space clearly smaller than between-group. Page width ≤1440px. ≥16px phone gutter. Align to a shared edge, deliberate centre or grid.

**Colour.** Name by job: `--text`, `--text-muted`, `--bg`, `--surface`, `--line`, `--accent`, `--danger`. No raw hex in components. Never meaning by colour alone. Dark mode is designed, not inverted: raised surfaces lighter than base.

**Shape.** ~3 radii (e.g. 8, 12, 20 plus pill) or square everywhere. Nested corners concentric: inner = outer − padding.

**Motion.** Purposeful only. Hover/press 150–250ms; reveals 250–400ms; no overshoot; never block input.

**Controls and forms.** Tap targets ≥44×44px. `cursor: pointer` on clickables. States: default, hover, pressed, focus-visible, disabled, loading; focus ring visible on every background. Labels above fields, always visible; placeholders show format only. Correct `type`, `inputmode`, `autocomplete`. Validate on blur, keep input, error next to field. Submitting button shows progress ("Sending…"), keeps width, can't double-submit.

**Copy.** Short, concrete, brand voice. Verb buttons naming the result ("Book a table", not "Submit"). No "Oops", "Click here", stray exclamation marks. Sentence case by default.

**Images.** One treatment. Width/height or `aspect-ratio` on every image. WebP/AVIF. One icon family matched to text weight.

**Finishing touches.** Favicon, `theme-color`, social share image, `::selection`, styled `:focus-visible`, designed 404, reduced-motion respected, no horizontal scroll at 390px.

## Audit mode (in order; report `where — rule — what to change`)

1. Search code for: `linear-gradient|radial-gradient|background-clip: text`, `border-left: [3-9]px`, `<hr`, `border-bottom` (judge each), `text-transform: uppercase` on small text, `·`/`•` in markup, banned font names, `01`–`09` in headings, `animation: … infinite`, missing `prefers-reduced-motion`, `transition: all`, `outline: none` without `:focus-visible`, `<img>` without width/height.
2. List every text/background pair and compute contrast ratios.
3. Count primary-colour usage; flag anything beyond the main action and the one highlight idea.
4. Check at 390px and 1440px; squint test; "this brand or a template?"
5. Fix everything, then re-check.

## Finish checklist

- [ ] One visual anchor per screen; squint test passes.
- [ ] Every size and space from the scale.
- [ ] Every text pair passes WCAG AA (calculated).
- [ ] No gradients, eyebrows, middot pills, thick side borders, decorative numbers or stray lines.
- [ ] Fonts not banned; choice explained in one line.
- [ ] Buttons/links have hover, pressed, visible focus, pointer cursor.
- [ ] Tap targets ≥44×44px on phone.
- [ ] Forms: visible labels, right keyboards, inline errors, loading and success states.
- [ ] No layout shift from images/fonts.
- [ ] No horizontal scroll at 390px; readable at 200% zoom.
- [ ] Reduced motion removes movement.
- [ ] No hype words, "Oops/Submit/Click here", three-part slogans.
- [ ] 404, empty states, footer cared for.
- [ ] Looks like its own brand and meets the one-line quality definition.

When finished, tell the person: the one-line definition of quality, fonts and why, colour tokens with contrast ratios, and what was removed or fixed.
