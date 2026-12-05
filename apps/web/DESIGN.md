---
name: Qiraat Hub
description: Source-aware Quran reading, recitation, and study.
colors:
  brand: "#234f67"
  page: "#f4f6f5"
  paper: "#fbfaf6"
  surface: "#ffffff"
  ink: "#1c2e37"
  muted: "#596c74"
  accent: "#a94f3d"
  danger: "#9a3329"
  line: "#d6e0e3"
  line-strong: "#b7c8ce"
  tint: "#e8eef0"
  selection: "#c9dce5"
  glass: "rgb(248 250 249 / 92%)"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Arial, Helvetica, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Barlow Semi Condensed, Arial, Helvetica, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Barlow Semi Condensed, Arial, Helvetica, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: 1.2
  body:
    fontFamily: "Barlow Semi Condensed, Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  arabic:
    fontFamily: "Noto Naskh Arabic, Amiri, Times New Roman, serif"
    fontSize: "1.875rem"
    lineHeight: 2.15
rounded:
  nav: "8px"
  control: "9px"
  action: "10px"
  content: "12px"
  panel: "14px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "#ffffff"
    rounded: "{rounded.action}"
    padding: "11px 18px"
    height: "46px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.brand}"
    rounded: "{rounded.control}"
    padding: "9px 14px"
    height: "42px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "#ffffff"
    rounded: "{rounded.action}"
    padding: "11px 18px"
    height: "46px"
  audio-player:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "clamp(16px, 2.5vw, 24px)"
  site-header:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.brand}"
    padding: "12px 0"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
    height: "46px"
---

# Design System: Qiraat Hub

## Overview

**Creative North Star: "The Recitation Notes Reading Room"**

Qiraat Hub is a working Quran reader for a global audience and recurring daily use. Its visual voice borrows the clarity of a printed listening edition: blue ink establishes the working frame, fine rules organize source context, and one oxide marker identifies the ayah currently in focus. Arabic text remains the subject, not a decorative texture.

The requested visual idioms are applied by task inside one system: minimalism protects long-form Quran text; Bento grids organize discovery; Spatial UI groups recitation and source notes with their passage; skeuomorphic, neomorphic, and claymorphic depth belongs to real audio controls; glass and Liquid Glass are limited to functional sticky navigation; Brutalist and Maximalist contrast and density appear only in non-scripture discovery areas. No surface wears all ten styles at once.

**Key Characteristics:**
- Cool, light reading grounds with ink-blue navigation and one warm active-state accent.
- Self-hosted Barlow Semi Condensed for interface hierarchy; a dedicated Arabic-capable serif fallback for Quran text.
- Structured, responsive indexes; contextual audio and rights information; no fabricated reading history.

## Colors

The palette is restrained and cool, with oxide red reserved for meaningful active or warning states.

### Primary
- **Ballpoint Blue** (`brand`): navigation, primary actions, selected reading context, and main headings.

### Tertiary
- **Oxide Marker** (`accent`): selected ayah and a small number of attention states; it never replaces the Quran text color.
- **Deletion Red** (`danger`): destructive account actions only.

### Neutral
- **Cool Page** (`page`): the broad site canvas.
- **Inlay Paper** (`paper`): reader and audio surfaces.
- **White Surface** (`surface`): fields and raised control faces.
- **Deep Ink** (`ink`): primary prose and labels.
- **Graphite Muted** (`muted`): secondary explanations and metadata.
- **Rule** (`line`) and **Strong Rule** (`line-strong`): dividers and field boundaries.
- **Blue Tint** (`tint`) and **Selection Mist** (`selection`): grouped context and selected text.

**The One Marker Rule.** Red signals a real state or a concise source label; it does not color scripture for emphasis.

## Typography

**Display Font:** Barlow Semi Condensed (self-hosted, with Arial/Helvetica fallback)

**Body Font:** Barlow Semi Condensed (with Arial/Helvetica fallback)

**Arabic Font:** Noto Naskh Arabic, Amiri, then a system serif fallback

**Character:** The condensed Latin family gives navigation and indexes a clear, printed-label rhythm. Quran text uses its Arabic-capable stack and keeps its own scale and line-height independent of Latin labels.

### Hierarchy
- **Display** (600, responsive 2.75–5rem, 1.04 line-height): the home-page statement.
- **Headline** (600, responsive 2.5–4.25rem, 1.08 line-height): primary route headings.
- **Title** (650, 1.2–1.65rem, 1.2 line-height): index, panel, and audio headings.
- **Body** (400, 1rem, 1.5 base line-height): interface prose; long explanations stay near 68ch.
- **Label** (600–700, 0.8125–0.9375rem): control labels, source notes, and tabular counts; uppercase is limited to compact status labels.
- **Arabic reading text** (user-adjustable 1.875rem or larger, generous 2.15 line-height): verified Quran content only.

**The Two-Script Rule.** Latin interface type never determines the size or fallback of Arabic Quran text.

## Layout

The app shell is a centered, wide reading workspace. The home page places its guest-first reading action before an unequal 12-column Bento composition: a surah index beside a quick-start recitation panel, then Juz, source, and account-personalization areas. At 640px and below, work areas stack in task order and the full navigation wraps instead of hiding links behind a clipped horizontal rail.

Surah and Juz indexes use one column on narrow screens, two columns from 768px, and three columns from 1100px. The Quran passage stays a readable continuous measure; the optional Mushaf layout keeps its page frame and selected ayah. Source and rights disclosures remain adjacent to their resource.

## Elevation & Depth

Most surfaces use tonal contrast and fine rules rather than elevation. Primary actions use a soft, blurred lift. The audio player is a contained surface; its actual buttons have a small tactile rest and pressed state. The sticky header uses a high-opacity translucent layer and blur so navigation stays legible while it overlays scrolling content.

### Shadow Vocabulary
- **Action lift** (`0 5px 12px`): primary and destructive action affordance.
- **Action hover** (`0 7px 14px`): modest hover lift, never a hard offset block.
- **Audio press** (`inset 0 1px 3px`): pressed audio control state only.

**The Functional Glass Rule.** Blur belongs only to a surface that stays over moving content; do not use it as page decoration.

## Shapes

Controls use compact 8–10px corners; content panels use 12–14px. Lists and scripture lines rely on full-width rules and open space rather than nested rounded cards. A row’s focus state is a clear outline, not a shape change that alters reading order.

## Components

### Buttons
- **Primary:** ballpoint blue with white text, 46px minimum height, 11px by 18px padding, and a soft lift.
- **Secondary:** white face with blue text, a clear rule, and 42px minimum height.
- **Danger:** oxide-red destructive action; use only for irreversible or destructive actions.
- **Focus / hover:** a visible oxide focus outline; color shift and a small soft lift on hover.

### Cards / Containers
- **Home discovery:** unequal Bento regions with one dominant reading index and adjacent recitation.
- **Reader surfaces:** paper ground and restrained rules; do not wrap each ayah in a dashboard card.
- **Audio:** its own labeled panel, selected-ayah count, native audio control, and existing playback states.

### Inputs / Fields
- **Style:** white face, strong neutral rule, and 9px corners; 46px minimum search-field height.
- **Focus:** visible 3px accent outline with offset; preserve browser zoom and native form semantics.
- **Selected settings:** tint and border change around the existing native input; never rely on color alone.

### Navigation
- **Desktop:** sticky translucent header with standard links and a blue brand mark.
- **Mobile:** same links wrap into a second row so every destination stays visible.
- **Focus / hover:** tinted background and a visible outline; navigation remains semantic anchors.

**Quick Recitation** is the signature interaction: an explicit Al-Fātiĥah starting point shares its index context with the existing audio controls. Its selected-ayah marker follows actual component state; it never implies prior listening or saved progress.

## Do's and Don'ts

### Do:
- **Do** keep public reading, searching, browsing, and listening available without signing in.
- **Do** keep source and rights notes close to the specific Quran edition or recitation.
- **Do** use the visual idioms only where their affordance supports the task, within this one palette and component language.
- **Do** keep the Arabic type stack and user-adjustable size independent from the Latin interface type.

### Don't:
- **Don't** invent Quran text, progress, recent listening, resource rights, or available audio states.
- **Don't** place account-bound personal actions ahead of public reading and recitation.
- **Don't** mix all ten requested aesthetics on one surface or apply glass and tactile depth as decoration.
- **Don't** use a generative or geometric approximation as Quran text or as a source illustration.