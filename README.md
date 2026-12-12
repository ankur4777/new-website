# YourCompany — local website source

This is the complete dark website UI, prepared as a standalone Next.js project for local development. It includes six live color palettes, original animated icons, two interactive 3D designs and their fallbacks, responsive layouts, and all 17 page layouts.

## Run on Windows with VS Code

1. Install Node.js **22.13 or newer** if it is not already installed.
2. Extract `digital-company-website-source.zip`.
3. Open the extracted `digital-company-website` folder in VS Code. Open the folder that contains `package.json`.
4. Select **Terminal > New Terminal**.
5. Run:

```powershell
npm install
npm run dev
```

6. Open **http://localhost:3000** in your browser.

Keep the terminal running while using the website. Press **Ctrl+C** to stop it. When you return later, run `npm run dev`; you only need to reinstall packages when dependencies change.

You can also double-click `START_LOCAL.bat` on Windows. It installs dependencies on the first run and starts the development server.

## If PowerShell blocks npm

Use the Windows command wrappers instead:

```powershell
npm.cmd install
npm.cmd run dev
```

Alternatively, choose **Command Prompt** as your VS Code terminal profile.

## If port 3000 is busy

```powershell
npm run dev -- --port 3001
```

Then open **http://localhost:3001**.

## Included pages

| Page                       | Local path                       |
| -------------------------- | -------------------------------- |
| Home                       | `/`                              |
| Expertise overview         | `/services`                      |
| Digital marketing          | `/services/digital-marketing`    |
| Web development            | `/services/web-development`      |
| Web applications           | `/services/web-applications`     |
| Software development       | `/services/software-development` |
| App development            | `/services/app-development`      |
| Studio / about             | `/about`                         |
| Our approach               | `/process`                       |
| Work collection            | `/work`                          |
| Orbit concept              | `/work/orbit`                    |
| Mono concept               | `/work/mono`                     |
| Stride concept             | `/work/stride`                   |
| Onda concept               | `/work/onda`                     |
| Frequently asked questions | `/faq`                           |
| Contact                    | `/contact`                       |
| Custom 404                 | Any unknown path                 |

## Where to edit

| Change                                                          | File                                 |
| --------------------------------------------------------------- | ------------------------------------ |
| Company name, service content, process, projects, FAQs          | `lib/studio-content.ts`              |
| Colours, typography, spacing, responsive styles, CSS animations | `app/globals.css`                    |
| Home page                                                       | `app/page.tsx`                       |
| Shared navigation and footer                                    | `components/studio/site-shell.tsx`   |
| 3D sculpture and fallback behaviour                             | `components/studio/scene.tsx`        |
| New Signal Bloom sculpture and cursor/touch interaction         | `components/studio/signal-bloom.tsx` |
| Palette names, colors, and default palette                      | `lib/palettes.ts`                    |
| Live palette picker                                            | `components/studio/palette-picker.tsx` |
| Animated icon artwork                                          | `components/studio/animated-icon.tsx` |
| Palette, icon animation, and playground styles                  | `app/design-studio.css`              |
| Project visuals and reusable sections                           | `components/studio/ui.tsx`           |
| Contact form and downloadable brief                             | `components/studio/contact-form.tsx` |
| Page titles and default description                             | `app/layout.tsx`                     |
| Browser icon                                                    | `public/favicon.svg`                 |

For example, change the temporary name in `lib/studio-content.ts`:

```ts
export const company = {
  name: "Your New Company Name",
  descriptor: "Digital, done differently.",
};
```

Save your changes; the development server updates automatically.

## Production build on your computer

```powershell
npm run build
npm start
```

Then open **http://localhost:3000**. `npm start` requires a successful build first.

## Type checking

```powershell
npm run typecheck
```

## Choose a color direction

Click **Color studio** in the bottom-right corner of any page. Each option previews its background, buttons, typography accents, icons, and both 3D sculptures. Your choice is remembered in your browser and survives navigation and reloads.

| Palette | Main accent | Second accent | Background |
| --- | --- | --- | --- |
| After Hours | Violet `#BEA5FF` | Mint `#A1E9DD` | `#0B0C10` |
| Blue Current | Cobalt `#79B8FF` | Ice `#84EFF8` | `#080D18` |
| Wild Signal | Emerald `#8BF0BF` | Lime `#D9F58C` | `#07110E` |
| Soft Voltage | Coral `#FFAD92` | Apricot `#FFD78D` | `#140E0E` |
| Golden Hour | Amber `#F5D488` | Periwinkle `#C4C5FB` | `#11100C` |
| Pink Frequency | Rose `#F5A7CF` | Lilac `#B6AFFF` | `#130C14` |

Violet remains the default until you choose a direction. To change the default for new visitors, update `defaultPalette` in `lib/palettes.ts` to `violet`, `cobalt`, `emerald`, `coral`, `amber`, or `rose`. The picker is a design-review control; it can be removed from `site-shell.tsx` when the final brand colors are selected.

## New: warm-white sections and Spark Catch

The services and FAQ sections now use warm-white backgrounds, dark readable text, and darker versions of the selected brand accents. The hero, portfolio, studio content, and 3D artwork retain their dark backgrounds.

**Spark Catch** is a small playable 3D arcade in the home page’s experiments section. It uses CSS perspective and six-sided cubes, so it also works without WebGL.

- Start a 30-second round with **Play a round**. The game never starts automatically.
- Move the cursor, drag horizontally on touch, or focus the board and use Left/Right to move the catcher.
- Catch bright cubes marked with a spark for points. Longer streaks earn up to a 3× multiplier.
- Avoid coral cubes marked with a cross. Catching one costs a life and five points; missing an ordinary spark only resets the streak.
- Pause with the button or Space while the board is focused. Resume keeps the current time and score. The game pauses when the tab is hidden, the browser loses focus, or the board leaves the viewport.
- Rounds end after 30 seconds or three glitches. The result screen shows your score and offers replay.
- Personal best is saved only in the visitor’s browser. No account, server, or tracking service is involved.
- Reduced-motion preferences disable decorative spinning. Essential game movement starts only after the visitor chooses to play.

The rules and scoring simulation are in `lib/spark-game.ts`, the renderer and controls in `components/studio/spark-catch.tsx`, and the new styling in `app/spark-catch.css`.

Run the game-logic checks with:

```powershell
npm.cmd run test:game
```

## Idea studio: requirements to an interactive concept

The home page has a new **Try your idea** shortcut and an Idea studio section before Spark Catch. Visitors can describe a project, choose a service, add or remove features, choose a dark or warm-light theme, pick a design style, and select a preset or custom accent color.

The preview uses a local, procedural design engine with **14 composition families** and **15 industry content and illustration profiles**. The brief shapes its visual seed, typography, artwork, page copy, sections and feature modules. Explicit cues such as cinematic, bento, minimal or editorial influence composition; explicit theme, color and service controls take priority. It requires no external AI API, key or paid service. It creates visual concepts with sample content using the available design families. User text is rendered through React as plain text.

**Make my preview** shows a short code-writing transition (roughly 2–2.5 seconds), then opens a full preview. The display includes a complete visual page with a hero, supporting content, illustrated collections and a closing section, or a software workspace or mobile app experience. **Another direction** cycles through different compositions while keeping the brief, selected features and explicit colors intact. A direction ID identifies the exact composition that travels with the enquiry. The same brief and direction number reproduce the same result.

The original SVG illustrations include café and food scenes, landscapes, architecture, skincare products, shopping products, learning material, fitness, care, finance, logistics and other subjects. They are drawn in code and served locally. No image download or external image service is needed. Dashboard directions include workspaces, a project board with a movable sample task, and analytics; mobile directions include a feed, a daily focus view and a collection with saveable items.

Try booking times, a sample shopping bag, a demo checkout, a member view, a scripted chat, and the other feature tabs. Desktop and phone views are available inside the full preview. **Back to choices** or Escape closes it; keyboard focus stays inside while it is open. Reduced-motion preferences and the footer motion setting shorten the transition and disable decorative animation.

After generating, **Get more. Make it real.** carries the exact preview requirements into the contact form using temporary session storage. Editing the inputs requires updating the preview before contacting, so the brief matches what the visitor saw. Stored handoffs expire after 24 hours. If browser storage is unavailable, a copyable brief and an enquiry-form link appear.

Set the real business email or international WhatsApp number via the public environment variables described below to enable a direct contact link. WhatsApp takes priority when both are provided. The link opens a message containing the brief for the visitor to review and send. Until a real destination is configured, the existing local enquiry form prepares a downloadable brief and clearly states that delivery is not connected.

Relevant files: `lib/project-concept.ts`, `components/studio/project-builder.tsx`, `components/studio/concept-preview.tsx`, `components/studio/concept-illustration.tsx`, `app/project-builder.css`, `app/concept-preview.css`, and `components/studio/contact-form.tsx`.

```powershell
npm.cmd run test:concept
```

## Signal Bloom controls

The home page includes **Signal Bloom** in the experiments section. Its nineteen curved metallic petals are generated directly in code, with no downloaded 3D models, textures, or animation clips.

- Move the pointer to attract, scatter, or swirl the petals using the three mode buttons.
- Click or tap the sculpture, or use **Make it bloom**, to send an opening pulse through the petals.
- Drag horizontally to turn the sculpture. On touch screens, vertical page scrolling remains available.
- Keyboard: Tab to the sculpture, use Left/Right to turn, and Enter/Space to bloom. Every action also has a labelled control.
- **Reset** returns it to its initial arrangement.
- Without WebGL2, an interactive CSS 3D version uses the same controls. Both versions respect reduced-motion settings and the footer motion toggle, and pause rendering while off screen.

The existing hero sculpture is retained and also responds to palette changes. The custom line icons animate on hover or keyboard focus in navigation, menus, service rows, process steps, contact choices, buttons, and the footer.

## Features and current scope

- Six dark palettes with a live, keyboard-accessible palette chooser.
- Original motion-ready SVG icons and cursor-reactive Signal Bloom sculpture.
- Interactive Three.js sculpture on WebGL2-capable devices.
- Animated CSS 3D fallback for browsers without WebGL.
- Reduced-motion support and a motion toggle in the footer.
- Responsive navigation, service menu, category filters, FAQ accordions, and interactive service previews.
- Validated contact UI that generates a downloadable project brief.
- Fonts are installed with npm and served locally; no font service is required at runtime.
- No database, API keys, hosting account, or ChatGPT sign-in is needed to run this local version.

The contact form **does not automatically send or store enquiries**. It supports reviewing, copying, downloading, or opening an email/WhatsApp message when a valid business contact is configured. Automated server-side delivery and storage would require a separately configured backend. Featured projects and their displayed data are labelled design concepts, not client results. Budget options are planning inputs, not service prices.

## What is in this ZIP

Application source, configuration, a dependency lockfile, the favicon, these instructions, and a Windows launcher. `node_modules`, build output, credentials, and hosting-specific runtime files are excluded. `npm install` downloads the required dependencies; use a local server rather than opening a file directly or using VS Code Live Server.

## Connect this folder to your GitHub repository

For a new extracted copy that does not already have Git history, run the following from the folder containing `package.json`:

```powershell
git init
git branch -M main
git remote add origin https://github.com/ankur4777/new-website.git
git add .
git commit -m "Add website with color studio and interactive 3D bloom"
git push -u origin main
```

If you already connected your local folder to the repository, copy the updated source files into that existing folder, then use `git add .`, `git commit`, and `git push`. Do not copy `node_modules` or `.next` between folders. The included `.gitignore` excludes dependencies, build output, local environment files, and TypeScript cache.


## Production configuration on Render

Use a Node Web Service with the repository's main branch and Node 22.13 or later.
Build command: `npm ci && npm run build`. Start command: `npm start`.

Set these public environment variables **before building** (see `.env.example`):

- `NEXT_PUBLIC_COMPANY_NAME` — real business name (the fallback is YourCompany).
- `NEXT_PUBLIC_COMPANY_EMAIL` — real public enquiry email.
- `NEXT_PUBLIC_COMPANY_WHATSAPP` — public business number including country code, digits only.
- `NEXT_PUBLIC_SITE_URL` — public production origin; Render's RENDER_EXTERNAL_URL is also supported for sitemap generation.

Never put private credentials in NEXT_PUBLIC variables. The contact page generates a local brief; the messaging links open a draft for the visitor to send. Until a valid contact is configured, visitors can copy or download the brief, but cannot deliver it through the site. A valid production URL generates the sitemap and robots sitemap reference.

Each expertise page now has a dedicated route and client bundle. Mobile and reduced-motion users use lightweight CSS sculpture fallbacks; GPU rendering stops when a scene is out of view or the tab is hidden. The app-development page has interactive sample concepts, platform guidance and a development roadmap. Software development has a business-solution explorer and seven-stage SDLC. The FAQ directory is searchable by topic.

Run the full regression suite with `node --experimental-strip-types --test tests/*.test.mjs` and build with `npm run build`.
