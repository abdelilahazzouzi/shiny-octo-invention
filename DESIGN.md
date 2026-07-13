---
name: Nordic Minimalist
colors:
  primary: "#0f172a"
  secondary: "#475569"
  accent: "#0284c7"
  neutral-bg: "#f8fafc"
  neutral-card: "#ffffff"
  border: "#e2e8f0"
  success: "#10b981"
  warning: "#f59e0b"
  danger: "#ef4444"
typography:
  h1:
    fontFamily: "Space Grotesk"
    fontSize: "2.25rem"
    fontWeight: "600"
  body:
    fontFamily: "Inter"
    fontSize: "0.95rem"
    fontWeight: "400"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  panel-card:
    backgroundColor: "{colors.neutral-card}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
---

## Overview
A calm, distraction-free design system optimized for high-focus reading and productivity. Rooted in Scandinavian minimalism, the design prioritizes breathing room, subtle contrast, and clean geometric lines.

## Colors
- **Primary (#0f172a):** Used for primary headings and high-contrast text.
- **Secondary (#475569):** Used for body copy, captions, and secondary actions.
- **Accent (#0284c7):** An arctic blue that guides the user's attention to primary actions, interactive elements, and positive statuses.
- **Neutral Background (#f8fafc):** A clean snow-white tone that serves as the foundation for the entire viewport.
- **Neutral Card (#ffffff):** A bright white container to isolate content modules cleanly.
- **Border (#e2e8f0):** Subtly structures layouts without visual clutter.

## Typography
Clean, legible sans-serif typefaces. `Space Grotesk` brings subtle geometric details to headings, while `Inter` provides high-density readability for body text and lesson materials.

## Do's and Don'ts
- **Do:** Keep generous padding around workspace panels.
- **Do:** Use borders (`#e2e8f0`) instead of heavy shadows to divide elements.
- **Don't:** Introduce vibrant gradients or blurry color blobs.
