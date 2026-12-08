---
name: monochrome-luxury-ui
description: Design and build web UI (React/HTML) in a monochrome, premium, Apple-like minimalist style — near-black/near-white/gray tonal palettes with a subtle warm or cool tint, restrained typography, and generous whitespace. Use this whenever the user asks for a "monochrome," "black and white," "grayscale," "premium," "luxury," "minimalist," or "Apple-style" look for a site, app, landing page, dashboard, or component — even if they just say "make it feel more premium" or "clean it up" without naming the palette explicitly. Also use when refining an existing UI that feels cluttered, colorful, or template-y toward a more restrained, high-end aesthetic. Works together with the frontend-design skill: that skill's process (brainstorm → plan → critique → build) still applies, and this skill supplies the specific token system and constraints for the monochrome-luxury direction.
---

# Monochrome Luxury UI

This is a specific aesthetic direction, not a general design process. If the `frontend-design` skill is available, follow its brainstorm → plan → critique → build loop; this skill fills in what the plan should actually contain for this look. If `frontend-design` isn't available, the condensed process below is enough on its own.

The reference point is minimalist luxury: think Apple's product pages, high-end fashion e-commerce, premium hardware marketing. The feeling comes from *restraint executed precisely* — generous space, exact alignment, a tight tonal palette, and typography that's confident enough to not need color. Every color decision should feel inevitable, never decorative.

## The core constraint: tonal, not colorful

The palette is grayscale plus one tint. Pick a single undertone for the whole design — warm (leaning ivory/cream, e.g. a near-white around `#FAFAF8` and near-black around `#1A1815`) or cool (leaning blue-slate, e.g. `#F7F8FA` and `#15171A`) — and let every gray step in the scale carry that same undertone. Mixing warm and cool grays in one design is what makes monochrome look accidental instead of intentional; commit to one direction before building anything.

Build a real tonal scale, not just "gray-100 through gray-900" from a default framework. Aim for 6-8 steps between your near-white and near-black, spaced so that adjacent steps are distinguishable but close — the whole point is that hierarchy comes from *subtle* value shifts, not from jumping straight from white to mid-gray.

**One accent, used sparingly.** A single muted accent color is allowed, reserved for primary calls-to-action and the one or two moments that genuinely need to draw the eye — a "Buy now" button, a critical status, a selected state. It should read as almost desaturated, closer to the tonal palette than to a typical brand color (think a muted graphite-blue or deep oxblood rather than a saturated brand color). If you find yourself reaching for the accent more than a couple of times per screen, that's a sign it's becoming decoration instead of signal — pull it back.

Never introduce a second hue. No color-coded categories, no rainbow charts, no gradient backgrounds. If something needs to be distinguished (chart series, tags, states), do it with the tonal scale, weight, size, icons, or position — not with additional colors.

## Typography

No fixed typeface mandate — choose what fits the brief — but the restraint has to show up in the choice: 1-2 typefaces total, used with real confidence. A single well-chosen sans (system-native like SF Pro/Inter, or a refined grotesk) carrying both display and body is often the most premium-reading choice precisely because it *doesn't* announce itself. If you do pair a display face with a body face, keep the display face quiet too — avoid anything decorative or overtly "designed."

What makes type feel premium here specifically:
- **Light and regular weights dominate.** Bold is a rare accent, not the default heading weight. A 300 or 400 weight headline set large reads more expensive than a 700 weight one.
- **Negative letter-spacing at large sizes.** Big display type (48px+) usually wants slightly tight tracking (-0.02em to -0.04em) to avoid looking loose and cheap.
- **Generous line-height in body text**, tight leading in headlines. The contrast between airy paragraphs and compact headlines is itself a hierarchy signal.
- **Size does the work weight would otherwise do.** Prefer a bigger, lighter headline over a smaller, bolder one.

## Layout and space

Whitespace is the primary luxury signal — spend more of it than feels natural at first. Concretely: wider margins than a default framework gives you, more vertical breathing room between sections, and padding inside components that feels slightly excessive until you compare it to a template default.

Depth should be barely-there: hairline borders (1px, 8-15% opacity against the background) instead of heavy drop shadows; if you use shadow at all, make it soft, low-opacity, and low-spread — a hint of elevation, not a floating card. Border-radius should be consistent across the whole design (pick one scale — e.g. 4px for small controls, 12px for cards — and stick to it) rather than mixing sharp and rounded arbitrarily.

Alignment has to be exact. In a palette this quiet, a 2px misalignment reads as sloppy in a way it wouldn't in a busier, more colorful design — there's nothing else to distract the eye. Check grid alignment carefully before considering a build done.

## Motion

If you use motion, keep it understated: slow, eased fades and subtle scale/translate on hover (think 1.02x scale, 150-250ms, ease-out) rather than bouncy or playful easing. Motion here should feel like weight and precision, not delight-for-its-own-sake. A design with zero motion is a legitimate choice; a design with loud motion undermines everything else this style is going for.

## Self-check before calling it done

- Are all grays pulling toward the same single undertone (all warm, or all cool — never mixed)?
- Is the accent color used in at most a couple of places, and does it feel muted rather than saturated?
- Would removing one weight of one element (a shadow, a border, a bold word) make it feel more expensive, not less? If yes, remove it.
- Does hierarchy come from space, size, and weight rather than color?
- Is alignment exact — no near-misses in the grid?