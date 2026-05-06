# Elden Ring App — Local Dev & GitHub Pages Deployment

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- A GitHub repository with GitHub Pages enabled

---

## 1. Install dependencies

```sh
cd elden-ring-app
npm install
```

---

## 2. Run locally (development)

```sh
npm run dev
```

Opens at `http://localhost:5176`

---

## 3. Build and preview the production bundle locally

```sh
npm run build
npm run preview
```

`npm run preview` serves the built `dist/` folder. Use this to verify the app works
with the base path before deploying.

> **Note:** The preview URL will include the base path (e.g. `/YOUR_REPO_NAME/elden-ring-app/`),
> so the root `/` will return a 404 — navigate to the full path shown in the terminal.

---

## 4. Configure the base URL (one-time, before first deploy)

Open `vite.config.ts` and replace `YOUR_REPO_NAME` with your actual GitHub repository name:

```ts
base: "/your-actual-repo-name/elden-ring-app/",
```

Example — if your repo URL is `https://github.com/johndoe/cavicosa-com`:

```ts
base: "/cavicosa-com/elden-ring-app/",
```

---

## 5. Enable GitHub Pages (one-time, in GitHub)

1. Push your code to GitHub.
2. Go to your repository → **Settings** → **Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose branch: `gh-pages` / `/ (root)`.
5. Click **Save**.

GitHub will automatically serve the `gh-pages` branch at:
`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/elden-ring-app/`

---

## 6. Deploy to GitHub Pages

```sh
npm run deploy
```

This runs `npm run build` first (via the `predeploy` script), then pushes the `dist/`
folder to the `gh-pages` branch automatically.

Wait ~1 minute for GitHub to publish the new version, then visit:
`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/elden-ring-app/`

---

## Summary of scripts

| Script            | Purpose                                            |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Start dev server on port 5176                      |
| `npm run build`   | TypeScript check + production build into `dist/`   |
| `npm run preview` | Serve `dist/` locally to test the production build |
| `npm run deploy`  | Build and push to the `gh-pages` branch            |
