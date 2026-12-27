# JZARO — Digital Builder Portfolio

A responsive, animated black / red / charcoal portfolio with a JZARO brand identity and an in-browser Control Room.

## Run locally
1. Extract the ZIP.
2. Open the `jzaro-portfolio` folder in VS Code.
3. Open `index.html` with Live Server, or double-click it to open in a browser.
4. No npm install or build command is required.

## Deploy
This is a static website. Upload the contents of this folder to a static host such as Vercel, Netlify or GitHub Pages. For Vercel, import the folder/repository as a static project; no build command is needed and the output directory is the project root.

## Control Room
- Click **CONTROL ROOM** in the footer.
- Starter PIN: `jzaro2026`
- Change `ADMIN_PASSWORD` near the top of `app.js` before publishing.
- The dashboard lets you add/remove projects, edit project descriptions, status, tech stack, live/repository URLs, hero copy, About, focus, contact details, social links and skills.
- JZARO remains the brand identity; no personal initial monogram is used.

## Important: understand the editing limitation
The Control Room in this static starter saves changes to the current browser's `localStorage`. This is useful for previewing and managing content on the same browser, but:
- it does **not** update the deployed website files;
- it does **not** sync edits to other visitors or devices;
- the PIN is visible in front-end JavaScript and is **not secure authentication**.

For a real live CMS where edits made on the website instantly update the public portfolio for everyone, connect a backend/database and real authentication (for example Supabase) before treating the admin as production-ready. Do not put private secrets in this static project.

## Current project links
- NutriAware: https://nutriaware-xi.vercel.app
- PlantCare AI: https://plantcare-ai-ezdf.onrender.com/
- ShopVoice: deployed, but its public URL is intentionally left blank until supplied in Control Room.
- NutriAware Showcase: https://nutriaware-showcase.vercel.app

Project visuals are custom CSS interface abstractions, not actual product screenshots. Replace them with real screenshots later if you want exact product previews.
