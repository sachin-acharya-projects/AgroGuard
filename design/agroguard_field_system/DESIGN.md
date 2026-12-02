# Design System Specification: The Terra-Digital Archive

## 1. Overview & Creative North Star
**Creative North Star: "The Terra-Digital Archive"**

This design system moves away from the sterile, "dashboard-in-a-box" aesthetic and toward a sophisticated, high-end editorial experience. We are not just building a tool; we are curating agricultural intelligence. The aesthetic combines the weight of traditional ledger-style documentation with the fluid, breathing room of modern high-tech interfaces.

By utilizing **Organic Brutalism**, we lean into heavy typography and intentional asymmetry. We break the rigid grid through "The Furrow Effect"—where content is organized in deep, vertical columns separated by negative space and tonal shifts rather than lines. This creates an interface that feels as grounded as the earth it monitors, yet as precise as the data it serves.

---

## 2. Colors & The Surface Manifesto
The palette is rooted in the "Deep Forest" and "Rich Loam" of the agricultural landscape. It uses high-chroma greens for action and muted, desaturated tones for long-form data reading.

### Primary Roles
*   **Primary (`#15451d`)**: The "Old Growth" green. Use for high-authority actions.
*   **Secondary (`#616036`)**: "Moss & Lichen." Used for auxiliary information and earth-toned grounding.
*   **Tertiary (`#20404f`)**: "Deep Water." Reserved for analytical insights and data-heavy overlays.

### The "No-Line" Rule
To achieve a premium, editorial feel, **1px solid borders are strictly prohibited** for sectioning. Boundaries must be defined solely through background color shifts or subtle tonal transitions. 
*   Place a `surface-container-low` section against a `surface` background to define a sidebar.
*   Use `surface-container-highest` only for the most critical floating elements.

### Surface Hierarchy & Nesting
Think of the UI as a series of physical layers of fine paper. 
*   **Base:** `surface` (#f7fbf0).
*   **The Inset:** Use `surface-container-low` (#f1f5ea) for content wells (e.g., the main feed).
*   **The Card:** Use `surface-container-lowest` (#ffffff) for individual data cards to make them "pop" through lightness rather than shadows.

### The "Glass & Gradient" Rule
Standard flat colors feel generic. To elevate the experience:
*   **CTAs:** Use a subtle linear gradient from `primary` (#15451d) to `primary_container` (#2e5d32) at 135 degrees.
*   **Floating Navigation:** Apply a `surface-variant` with 70% opacity and a `20px` backdrop-blur to create a "frosted glass" effect that allows the agricultural data to bleed through the UI subtly.

---

## 3. Typography
We use a high-contrast pairing to balance authority with utility.

*   **Display & Headlines (Manrope):** Geometric and modern. These should be used with tight letter-spacing (-2%) to feel authoritative and "editorial."
*   **Body & Labels (Work Sans):** Chosen for its exceptional legibility in data-dense tables and technical reports.

### Hierarchy
*   **Display-LG (3.5rem):** Reserved for hero metrics or high-level status (e.g., "Field Health: Optimal").
*   **Headline-SM (1.5rem):** Used for section headers. Always paired with a `primary` color token.
*   **Title-SM (1rem):** Bold Work Sans for card titles.
*   **Label-MD (0.75rem):** All-caps with 5% letter spacing for metadata and table headers.

---

## 4. Elevation & Depth
In this system, depth is a result of **Tonal Layering**, not structural ornamentation.

*   **The Layering Principle:** Stacking tiers creates hierarchy. An "Alert" card should be `surface-container-lowest` sitting on a `surface-dim` backdrop. This creates a natural "lift."
*   **Ambient Shadows:** If a floating element (like a Modal) requires a shadow, use the `on-surface` color at 4% opacity with a 32px blur and 16px offset. It should look like a soft glow of light, not a dark smudge.
*   **The Ghost Border Fallback:** If a border is required for accessibility in data tables, use `outline-variant` at **15% opacity**. It should be felt, not seen.
*   **Interactive Depth:** On hover, a card should not grow; instead, transition its background from `surface-container-low` to `surface-container-lowest`.

---

## 5. Components

### Buttons
*   **Primary:** Gradient of `primary` to `primary-container`. `xl` roundedness (0.75rem). No border.
*   **Secondary:** Ghost style. No background, `outline` text.
*   **Tertiary:** `surface-container-high` background with `on-surface` text.

### Chips (Agricultural Tags)
*   Used for crop types or status. Use `secondary-container` with `on-secondary-container` text. Roundedness: `full`.

### Input Fields
*   **The "Underline" Aesthetic:** Use a `surface-container-highest` background with a 2px bottom-only border in `outline`. On focus, the bottom border transitions to `primary`.

### Cards & Lists
*   **Rule:** No dividers. 
*   Separate list items using `16px` of vertical white space. 
*   Use alternating tonal backgrounds (Zebra-striping with `surface` and `surface-container-low`) for large data tables.

### The "Field Map" Component (Custom)
*   For agricultural mapping, the UI should use a `tertiary-container` overlay for data tooltips to contrast against the green map, using the Glassmorphism rule (80% opacity).

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical layouts. A 60/40 split for data and visualization is more "Editorial" than a standard 50/50.
*   **Do** use the `primary-fixed` token for "Success" states instead of a generic bright green; it maintains the brand's sophisticated palette.
*   **Do** provide ample breathing room. If you think there is enough whitespace, add 8px more.

### Don't:
*   **Don't** use pure black (#000000) for text. Always use `on-surface` (#181d16).
*   **Don't** use standard Material Design shadows. They are too "software-like" for this bespoke aesthetic.
*   **Don't** use icons without labels for primary navigation. Trust is built through clarity.
*   **Don't** use 100% opaque `outline` tokens for borders. Always soften them to 10-20% opacity.