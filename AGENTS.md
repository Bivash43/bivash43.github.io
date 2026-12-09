# AGENTS.md — Desk Portfolio v2 Working Rules

These permanent rules apply to all future sessions working on this repository.

## 1. Branch & Git Safety
- **Always work exclusively on the `desk-v2` branch.**
- **Never edit, commit to, reset, force-push, or push anything to `main`** until explicitly instructed by the user. The current live portfolio runs from `main`.
- Verify the active branch (`git branch --show-current`) before making edits or commits.

## 2. Visual Direction & Assets
- **Use the real attached desk photo (`IMG_3005.jpg`) as a realistic full-bleed background scene** paired with crisp, perspective-aligned HTML/CSS overlays.
- **Never generate cartoonish SVG desk illustrations** in place of the real desk photo.
- Keep visual integrations cohesive with the photo's natural warm desk lighting, subtle screen glow, paper shadows, and dark-mode room ambiance.

## 3. UI & Engineering Standards
- Keep all UI typography sharp, crisp, and **dark-mode IDE themed** (monospace accents, subtle syntax borders, high legibility).
- Ensure responsive desktop scaling fits the full desk scene cleanly without horizontal scrolling, and maintain clean responsive behavior for mobile/recruiter views when implemented.
- Preserve `.github/workflows/deploy.yml` so automated GitHub Pages deployment stays ready when `desk-v2` is eventually promoted.

## 4. End-of-Sprint Workflow
- At the end of **every sprint**:
  1. Update the **Sprint Status Checklist** in `PORTFOLIO_SPEC.md` to reflect completed, in-progress, or updated items.
  2. Stage and commit all changes cleanly to the `desk-v2` branch with a clear commit message.
