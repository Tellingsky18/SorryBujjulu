# A Tiny Surprise For You 💌 | Romantic Apology Mini-Experience

An interactive, handmade-style romantic apology website and mini-game built for a long-distance relationship.

## 🌸 Experience Journey
1. **Scene 1 (The Opening)**: "HEY, YOU!!" — Features two cute animated dolls holding hands with an invitation to open a tiny surprise.
2. **Scene 2 (Playful Drama / Ragebait)**: When she clicks "NOPE 🙄", a crying bear doll appears with tear streams, broken heart animations, and a dramatic but humorous plea ("EXCUSE ME??? 😭").
3. **Scene 3 (Secret Envelope)**: An illustrated paper envelope with a wax heart seal, airmail badge, washi tape, and handwritten address label ("For my favorite human 🌸"). Tapping the envelope unseals it with smooth 3D unfolding animations.
4. **Scene 4 (The Love Letter)**: Scrapbook paper letter with soft lines, vintage postmark, pressed flower, and sincere apology text.
5. **Scene 5 (Final Surprise & Hug)**: Long-distance relationship animation where two characters on opposite sides cross the distance to share a cute hug with a heart explosion and interactive hug counter.

---

## 🛠️ Tech Stack
- **HTML5**: Semantic tags, accessible attributes, and responsive layout.
- **CSS3**: Pure CSS illustrations (bears and bunnies), washi tape, paper textures, keyframe animations, and `prefers-reduced-motion` support.
- **Vanilla JavaScript**: Scene management, interactive animations, and built-in Web Audio API chimes (no external audio files required!).
- **Zero build dependencies**: Fully static and self-contained.

---

## 🚀 How to Deploy on GitHub Pages

1. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com) and click **New Repository**.
   - Name it (e.g., `for-my-love` or `apology-website`).
   - Leave it public (or private if you have GitHub Pro/Student).

2. **Upload / Push Your Files**:
   - Push the contents of this folder (`index.html`, `style.css`, `script.js`, `README.md`) directly to your repository's root branch (e.g. `main`).
   ```bash
   git init
   git add .
   git commit -m "Initial commit of interactive love letter"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - In your GitHub repository, click on **Settings** (tab at the top).
   - In the left sidebar, click **Pages**.
   - Under **Build and deployment** > **Source**, select `Deploy from a branch`.
   - Under **Branch**, select `main` and folder `/ (root)`.
   - Click **Save**.

4. **Visit the Live URL**:
   - Within 1–2 minutes, GitHub Pages will deploy your site to:
     `https://<your-username>.github.io/<your-repo-name>/`
   - Share this link with her! 💌

---

## ✍️ Customizing the Letter
To edit the text of the apology letter, open `index.html` and look for the `<div class="letter-body">` section inside **Scene 4**. You can customize any of the sentences, greetings, or sign-offs directly!
