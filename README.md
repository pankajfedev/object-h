# MedEquip ERP — Admin (demo)

React + Vite + TypeScript admin UI with dashboard, modules, and demo login.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Deploy to GitHub + Vercel (free)

### 1) Push this repo to GitHub

Create a **new empty repository** on GitHub (no README/license if Git asks—your project already has files).

Then in this folder:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

Use your real GitHub username and repository name. If GitHub shows HTTPS vs SSH, either URL works if your credentials are set up.

### 2) Import on Vercel

1. Sign in at [vercel.com](https://vercel.com) with **Continue with GitHub**.
2. **Add New… → Project** → **Import** your repository.
3. Vercel should detect **Vite**:  
   - **Build Command:** `npm run build`  
   - **Output Directory:** `dist`  
4. Click **Deploy**.

Your live URL will look like `https://your-repo.vercel.app`. Share that link.

This repo includes `vercel.json` so client-side routes (e.g. `/dashboard`) work after refresh.

---

Built with Vite template tooling; see Vite docs for ESLint/React Compiler options if you extend the stack.
