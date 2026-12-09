# Desk Portfolio v2 — Product Specification & Sprint Roadmap

## Product Vision
An interactive developer portfolio for **Bivash Thapa Magar** (*Software Engineer & AI Researcher*) built directly on a realistic photograph of his real desk (`IMG_3005.jpg`), combining:
- Dual-screen dark-mode IDE UI (left laptop + centered primary monitor)
- Color-coded wall sticky-note navigation and live status notes
- A live ticking `Europe/London` digital desk clock
- Subtle ambient realism (e.g., coffee mug steam)
- A personal "Off the Clock" electric guitar showcase
- A recruiter-friendly single-page CV mode for mobile visitors and desktop quick-switching

---

## Core Architecture

### 1. Realistic Desk Stage (`IMG_3005.jpg`)
- Full-bleed background stage built on the real desk photo (`IMG_3005.jpg`) with crisp, accurately positioned HTML/CSS interactive overlays.
- Scales cleanly across standard desktop viewports without horizontal scrolling.

### 2. Wall Top-Right: Color-Coded Sticky Notes
- **Main Navigation (4 Yellow Sticky Notes):**
  - `Experience`
  - `Projects`
  - `Education`
  - `Contact`
- **Live Status / Current Focus (3 Teal/Blue Sticky Notes, slightly offset):**
  - `MRes AI Research`
  - `Agentic AI Assistant`
  - `Open to 2027 SWE/AI Roles`
- Realistic subtle paper shadows and gentle hover-lift interaction.

### 3. Dual-Screen IDE Master–Detail Interaction
- Both the angled left laptop screen and the centered primary desktop monitor use sharp dark-mode IDE/terminal styling with monospace accents, subtle syntax borders, and a bottom status bar (`main* • Python • London, UK`).
- Clicking any of the **4 yellow navigation sticky notes** updates both screens in sync:
  - **Left Laptop Screen:** Acts as the **index / timeline selector** (or live `system_status.json` overview on initial load).
  - **Center Desktop Monitor:** Acts as the **detailed view** (or `README.md` hero view on initial load).

### 4. Desk Props & Ambient Details
- **Digital Desk Clock (below center monitor):** Rectangular black display showing live ticking `Europe/London` time in `HH:MM` format with crisp white LED-style digits.
- **Coffee Mug (right of monitor):** Subtle looping rising steam overlay aligned above the mug lid.
- **PRS Electric Guitar (far right edge):** Interactive hotspot that opens an **"Off the Clock"** personal modal highlighting bands, hobbies, and Instagram.

### 5. Mobile & Recruiter Experience
- **Mobile Default:** Automatically serves a clean, fast, single-page **Recruiter CV View** on mobile devices, accompanied by a subtle banner encouraging visitors to open the site on desktop to explore the interactive desk.
- **Desktop Mode Toggle:** Provides a clean toggle on desktop allowing visitors to switch seamlessly between **Desk Mode** and **Recruiter View**.

---

## Sprint Status Checklist

- [x] **Sprint 1 — Realistic Desk Base, Clock, Mug Steam & IDE Screen Frames** *(Status: Completed)*
  - Transition stage to realistic full-bleed `IMG_3005.jpg` studio-lit desk photo with perspective-aligned HTML/CSS overlays
  - Live ticking `Europe/London` `HH:MM` digital clock beneath monitor
  - Repositioned red-lid coffee mug with subtle looping steam animation and interactive edge glow
  - Linux-themed dark-mode IDE screen frames on left laptop and center monitor (`main* • Python • London, UK`) with two-stage hover peek and delayed/click centered focus zoom
  - Interactive silhouette edge-glow overlays for repositioned wall headphones, PRS electric guitar, mechanical keyboard, wireless mouse, desk sticky note pad, and enlarged ring
  - Responsive desktop scaling with native-resolution photo rendering and zero horizontal scroll
- [x] **Sprint 2 — Sticky-Note Navigation & Dual-Screen Master–Detail Logic** *(Status: Completed)*
  - Wire the 4 yellow sticky notes (`01. Experience`, `02. Projects`, `03. Education`, `04. Contact`) with elevated active state + push-pin indicator and `Home / README` reset button
  - Wire the 3 teal/blue live focus sticky notes (`MRes AI Research`, `Agentic AI Assistant`, `Open to 2027 SWE/AI Roles`) for direct deep-jump into matching sections & items
  - Sync left laptop workspace file Explorer (`README.md`, `experience.md`, `projects.json`, `education.md`, `contact.sh`) and dynamic 4-key Experience/Education JSON (`active_file`, `inspecting`, `duration`, `core`) with center monitor contextual lists and detail views
  - Restore two-stage hover peek + delayed centered dwell zoom on both screens alongside the pinned Center Monitor `Focus` toggle, `D`-key calibration HUD, and smooth panel transitions
- [x] **Sprint 3 — Full Portfolio Content Population** *(Status: Completed)*
  - Populated Landing (`README.md` + `system_status.json`), Experience (Kathmandu & UK roles), Projects (`XAI Drift Audit`, `Agentic AI Assistant`, `Calendar & Timetable Automation`, `Project Sentinel`), Education (Hertfordshire Business School MRes expected Sep 2027, `7BUS2256`, `High Achiever Commendation — 7BUS2258`, and Kathmandu qualifications), and static GitHub Pages Contact actions
  - Added `Bivash43` GitHub links, tech stack metadata, project outcomes, honors badge, and updated downloadable CV PDF inside the dual-screen IDE views
- [ ] **Sprint 4 — PRS Guitar "Off the Clock" Modal** *(Status: Upcoming)*
  - Make the PRS electric guitar hotspot interactive with subtle hover feedback
  - Build the "Off the Clock" personal modal (bands, hobbies, Instagram)
- [ ] **Sprint 5 — Mobile Recruiter View, Desktop Mode Toggle & GitHub Pages Build Prep** *(Status: Upcoming)*
  - Build clean single-page Recruiter CV view as the mobile default with desktop-experience banner
  - Add desktop toggle between Desk Mode and Recruiter View
  - Verify production build (`npm run build`) and GitHub Pages deployment readiness via `.github/workflows/deploy.yml`
