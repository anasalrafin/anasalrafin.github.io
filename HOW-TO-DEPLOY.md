# Your website — how to put it online, edit it, and see visitors

**The setup:** GitHub Pages hosts the site for free. Only you can change it, because only you can push to your GitHub repository. GoatCounter counts visitors for free. It uses no cookies, so you don't need a cookie banner.

| What | Where |
|---|---|
| Website files | this `website` folder |
| Your site address (after step 2) | `https://YOUR-GITHUB-USERNAME.github.io` |
| Visitor stats (after step 4) | `https://YOUR-CODE.goatcounter.com` |

---

## 0. Look at it on your computer first

In PowerShell:

```powershell
cd "D:\ANAS MDE\HTL-20261121T050128Z-1-001\website"
```

```powershell
python -m http.server 8080
```

Then open http://localhost:8080 in your browser. Press `Ctrl+C` in PowerShell to stop it.

---

## 1. Make a GitHub account (skip this if you already have one)

1. Go to https://github.com/signup and sign up. It's free.
2. Pick your username carefully, because it becomes part of your web address. For example, the username `anas-al-rafin` gives you `anas-al-rafin.github.io`.

## 2. Create the repository

1. Go to https://github.com/new.
2. **Repository name:** type exactly `YOUR-USERNAME.github.io`, using your real username.
3. Choose **Public**. Free GitHub Pages needs a public repository. Anyone can *see* the files, but **only you can change them**.
4. Leave everything else unticked and click **Create repository**.

## 3. Upload the site (one time)

In PowerShell, run these one by one. Replace `YOUR-USERNAME` with your username:

```powershell
cd "D:\ANAS MDE\HTL-20261121T050128Z-1-001\website"
```

```powershell
git init -b main
```

```powershell
git add .
```

```powershell
git commit -m "First version of my website"
```

```powershell
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
```

```powershell
git push -u origin main
```

The first push opens a browser window so you can log in to GitHub. Then:

1. On GitHub, open your repository, then **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
3. Wait 1–2 minutes and open `https://YOUR-USERNAME.github.io`. Your site is live. 🎉

> Want to add a collaborator later? Don't, unless you want them to be able to edit too. Nobody else can change the site unless you invite them under **Settings → Collaborators**.

## 4. Turn on visitor stats (GoatCounter, free)

1. Go to https://www.goatcounter.com/signup.
2. Choose a **code**, for example `anas`. Your dashboard will be `https://anas.goatcounter.com`.
3. Open `website/assets/js/main.js` and change line 8:
   ```js
   const GOATCOUNTER_CODE = 'YOUR-GOATCOUNTER-CODE';
   ```
   to your code, for example:
   ```js
   const GOATCOUNTER_CODE = 'anas';
   ```
4. Save the file and publish the change (see step 5).
5. Visit your site once, then open `https://YOUR-CODE.goatcounter.com`. It shows visitors, which pages they read, which countries they're from, and which sites sent them.

Visits from your own computer while you preview at `localhost` are **not** counted.

---

## 5. Editing the site later

**Option A — in the browser (easiest, works on any computer):**
1. Open your repository on github.com and click the file you want to change, for example `experience.html`.
2. Click the ✏️ pencil icon, make your change, then click **Commit changes**.
3. The site updates in about 1 minute.

**Option B — on this PC:** edit the files in this folder (VS Code or Notepad works), then run:

```powershell
cd "D:\ANAS MDE\HTL-20261121T050128Z-1-001\website"
```

```powershell
git add .
```

```powershell
git commit -m "Update website"
```

```powershell
git push
```

### Which file has what

| Page | File |
|---|---|
| Home / About | `index.html` |
| Research | `research.html` |
| Publications | `publications.html` |
| Experience + Trainings | `experience.html` |
| Team projects + Awards | `projects.html` |
| AIAA + Robotics Club | `leadership.html` |
| CAD & Simulation gallery | `cad-simulation.html` |
| Education + Skills | `background.html` |
| Menu, footer links, stats code | `assets/js/main.js` |
| Colors and fonts | top of `assets/css/style.css` |

### Common edits

- **Change text:** find the sentence in the HTML file and type over it. Leave the `<tags>` around it alone.
- **Add a photo:** put the image in `assets/img/<page-folder>/`. Then copy an existing line like this one and change the file name and description:
  ```html
  <a href="assets/img/mars-rover/01.webp" data-lb><img src="assets/img/mars-rover/01.webp" alt="AUST Mars Rover" loading="lazy"></a>
  ```
  JPG and PNG work. WebP files are smaller, and https://squoosh.app converts images for free.
- **Add a publication:** in `publications.html`, copy one `<div class="pub"> ... </div>` block and edit it.
- **Fill in a placeholder:** search the files for `class="todo"`. Those yellow boxes are things still missing.

---

## Optional: your own domain (e.g. anasalrafin.com)

Buy a domain (about $10/year, for example from Cloudflare or Namecheap). Then on GitHub open **Settings → Pages → Custom domain** and follow GitHub's instructions. GitHub still hosts it for free.

## Notes

- `tools/` only holds the helper scripts used to copy your images from Google Sites. The website doesn't need them. `tools/raw` (the original images) and `tools/node_modules` are not uploaded.
- Fonts come from Google Fonts. The only other outside service is GoatCounter.
