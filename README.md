# Derartu Moti — Frontend Portfolio (v1)

A clean, responsive static portfolio built with **Vanilla HTML5, CSS3 and ES6 JavaScript** (no React, no Tailwind, no build tools).

## Run locally
1. Open the `my-portfolio` folder in VS Code (`File → Open Folder`).
2. Install the **Live Server** extension and click **Go Live** (bottom-right).
3. Open `http://localhost:5500`. ES modules (`type="module"`) do not work with plain `file://`.
4. Press `F12` and toggle the mobile view to check responsiveness.

## Make it yours
All content lives in **`js/projects-data.js`**:
- `profile`: name, role, bio, email, `github`, `telegram` (username without `@`), and `cv` (put a PDF in `assets/` and set `cv: "assets/CV.pdf"`).
- `skills`: the chip list.
- `projects`: 3 starter project ideas (`Campus Course Finder`, `Focus 25 Timer`, `Club & Event Board`).

**About the starter projects:** they are placeholders you can actually build this week. Each uses only HTML, CSS and JS, and each maps to a table you can add next session (`courses`, `sessions`, `clubs`, `messages`). Replace them with anything you build yourself, then fill in `live` and `github` URLs — empty links display as "(soon)" rather than broken buttons.

## Push to GitHub
Create an **empty Public** repo named `my-portfolio` (do not tick README or .gitignore), then run in the VS Code terminal:

```bash
git init
git status
git add .
git commit -m "feat: build v1 static portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/my-portfolio.git
git push -u origin main
```

Future updates: `git add .` → `git commit -m "update: ..."` → `git push`.

## Deploy live
- **Vercel** (recommended): `vercel.com` → Continue with GitHub → Add New Project → Import → Deploy.
- **GitHub Pages**: repo → Settings → Pages → `main` / `(root)` → Save.
- **Netlify Drop**: drag the `my-portfolio` folder onto `app.netlify.com/drop`.

## Next session
Swap the static arrays in `js/projects-data.js` for Supabase / PostgreSQL queries (projects + messages tables) and save contact form messages in the database — zero HTML rewrite needed.

## Submission
Post your **live URL**, **GitHub repo link**, and **team name & members** in Telegram `@AUWC_DevIntermediate`.
