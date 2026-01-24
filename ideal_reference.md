# Ideal Reference & Fix Plan

**"The Shibuya Standard"**

## 1. Golden State Definition
The "Ideal" version of this website is a chaotic but controlled "Cyber-PDA" interface.

### A. Layout Structure (The "Shell")
*   **Header (HUD Top)**:
    *   **Position**: Fixed, Top, Z-Index: 1000.
    *   **Height**: 80-100px.
    *   **Visuals**: Glassmorphism + Scanline overlay. The "System Status" ticker runs here.
*   **Navigation (Drawer/Sidebar)**:
    *   **Position**: Fixed, Left.
    *   **Z-Index**: 900 (Below Header) OR 1100 (Overlay).
    *   *Decision*: For "Shibuya Punk", an Overlay that slides OUT from the left (covering content) is best. It should NOT clip with the header visuals. It should start *below* the header or be fully full-height with a cutout.
    *   **Ideal Pos**: `top: 0`, `height: 100vh`, `padding-top: 120px` (to prevent text hitting the header).
*   **Main Content (The "Viewport")**:
    *   **Container**: `padding-top: 120px`. relative position.
    *   **Scroll**: The BODY scrolls. The generic containers should NOT have `overflow: auto` unless it's a specific "text log" box.

### B. Home Section
*   **Hero Text**: "REASON TO EXIST". Huge, Glitching, White/Acid Green.
*   **NPC**: Fixed/Absolute on the right.
    *   **Position**: `right: 0` or `right: 5%`. Not `-15%` (offscreen).
    *   **Interaction**: Text wraps around it (using `shape-outside` or simple width constraints).

---

## 2. Issues & Solution Analysis

| Component | Current State (The "Trash") | Ideal State (The "Fix") | Code Action |
| :--- | :--- | :--- | :--- |
| **Navigation** | Clips with Header. Text too far right. | Starts below header OR has padding. Text aligns left with breathing room. | **Menu.module.scss**: Increase `padding-top` to 120px. Adjust `z-index` to be distinctly below or above Header. |
| **Hero Text** | "Disappeared" / Invisible. | Visible, aggressive glitch effect. | **global.scss**: The `.glitch-text` class is missing animation keyframes. It's just static layers. We need to add `clip-path` animations. **Home.jsx**: Verify `GlitchText` props. |
| **NPC** | "Wedged" in right edge (`right: -15%`). | Visible, standing comfortably on the right. | **NPC.module.scss**: Change `right: -15%` to `right: 0` or `right: 2vw`. |
| **Scrolling** | "Nested Scroll" (Double scrollbar). | Single global scrollbar. Smooth. | **Home.module.scss**: Remove `overflow-x: hidden` if it's locking height, or ensure `min-height` doesn't conflict with `padding`. Check `App.module.scss` for fixed/overflow conflicts. |

## 3. Discussion Points
1.  **Header vs Menu**: Do you want the Menu to slide *over* the Header (total blackout) or slide *under* it (like a drawer)? Current code has Menu on top (Z 9000 vs 10000... wait, Header is 10010). So Menu is UNDER Header. But `top: 0` makes it look clipped. -> **Fix: Add padding to top of Menu.**
2.  **Glitch Logic**: The `.glitch-text` CSS found in `global.scss` is incomplete. It needs `@keyframes` for the clip-path jumping.

---

## 4. Implementation Steps
1.  **Fix Global Styles**: Add the missing `@keyframes glitch-anim` and proper `.glitch-text` properties.
2.  **Fix Menu**: Add `padding-top: 110px` (Header + 5px) to `menuList` or container.
3.  **Fix NPC**: Adjust `right` value.
4.  **Fix Home Scroll**: Analyze/Remove `overflow` on Home section.

---

## 5. Current State Snapshot (Post-Reset)

| Feature | Status | Details |
| :--- | :--- | :--- |
| **Engine** | **Stable/Unoptimized** | Uses `margin-left` for Page Slide. Causes "repaint" lag but keeps Anchor Links synchronized with layout. |
| **Layout** | **Robust** | `width: 100%` globally (No side scroll). `overflow-x: hidden` active. Vertical spacing reset ($content-top-offset: 0). |
| **NPC** | **Fixed Overlay** | Static Image at `right: -10rem`. NO text wrapping/interactions. |
| **Components** | **Clean** | All "Spacer" logic deleted. Sections (`Home`, `About`, etc) are pure block elements. |
| **Configs** | **Restored** | `variables.scss` contains all Glitch, Portfolio, and NPC basic settings. |
