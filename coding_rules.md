# Coding Rules & Directives

## 1. The "Shibuya Standard" (Aesthetics)
- **Vibe**: Cyberpunk Y2K, Grunge, Acid Graphics.
- **Colors**: Acid Green (`#b0d227`), Volcanic Orange (`#42eb6d`), Deep Black (`#050505`).
- **Typography**: Glitch fonts, Pixel fonts, bold jagged headers.
- **Motion**: Everything must feel "live" (hover effects, CRT flickers, micro-interactions).

## 2. Engineering Standards
- **Incremental & Robust**: Do not rewrite files from scratch unless necessary. Verify each step.
- **Configurable**: Expose "Magic Numbers" (colors, sizes, offsets) in `src/styles/variables.scss` so the User can tweak them.
- **Modular**: Keep components focused.

## 3. Critical Safety Protocols
- **NO PLACEHOLDERS IN LOGIC**: When using `replace_file_content` or overwriting a file (e.g., `App.jsx`), NEVER insert comments like `// ... rest of code` or `// state goes here`. You MUST write the FULL, working code. A partial file is a broken file.
- **Verify Imports**: After moving components (like the NPC), verify that imports are correctly removed from the old location and added to the new one.
- **NO GHOST CODING**: Do not report success or assume output based on confidence. Always verify the build status or file content before claiming a task is done. Report facts, not assumptions.

## 4. Performance: The Pause Protocol (LOD Scaling)
- **Problem**: Heavy layout transitions (like sidebar slides) cause lag (7 FPS) when complex animations are running.
- **Solution**: Do NOT try to interpolate the layout with complex JS. Instead, **PAUSE** the expensive effects.
    - **Trigger**: Detect the start of the interaction (e.g., `isResizing` state).
    - **Action**: Use CSS to `display: none` or `animation: none` on the heavy layers (e.g., `.resizing .glitch-text::before`) for the duration of the transition.
    - **Philosophy**: It is better to have a static 60FPS slide than a jittery 7FPS animated slide. Stability > Novelty.

## 5. The Protocol of Precision (Micro-Effective Strategy)
- **Principle**: "Change as little as possible to achieve the maximum effect."
- **Execution**:
    1.  **Diagnose Root Cause**: Don't rewrite the engine (e.g., switching to Framer Motion) if the problem is just one expensive shader (GlitchText).
    2.  **Modular Fixes**: Implement fixes that can be turned on/off (e.g., `isResizing` state) without breaking the core structure.
    3.  **Baseline Protection**: Never commit a change that risks the "Pitch Black" state. Always keep a working fallback.
    4.  **Action**: Prefer ONE targeted CSS class change over TWENTY lines of JavaScript logic.
