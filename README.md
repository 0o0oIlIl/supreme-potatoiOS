# CART3R iOS SIM 2.0 — Ultimate Edition

A responsive iOS-inspired web simulator made with plain HTML, CSS and JavaScript. No framework, build system, backend or external libraries are required.

## Included features
- iOS-inspired home screen, clock, widgets and dock
- Sileo-inspired fictional package catalog with category tabs and simulated GET actions
- Jailbreak Lab with a visual-only state toggle
- iPad-style app switcher
- Control Center with simulated toggles and brightness/volume sliders
- Notifications panel
- Settings with local UI toggles
- Demo Files, Terminal, App Store, Photos and About apps
- Responsive layouts, touch-friendly controls and reduced-motion support

## Run locally
Open `index.html` in a modern browser, or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `app.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for deployment and open the URL GitHub provides.

## Safety and technical limitations
This is a front-end simulation, not iOS/iPadOS, a virtual machine, a jailbreak, or a port of iDroid/ikernel. A GitHub Pages website cannot boot the iOS kernel or an Android kernel, install real Sileo/IPA/DEB packages, run native iOS apps, obtain root privileges, access private device files, or alter device security. The package catalog is fictional; install buttons only update in-memory UI state. Terminal commands are interpreted by JavaScript in the page and are not passed to a shell.

GPU acceleration, frame rate and thermal throttling are controlled by the browser, operating system and device hardware. A website cannot disable thermal limits or force unrestricted GPU performance. This project avoids heavy 3D rendering and uses lightweight CSS effects to remain responsive on mobile devices.

The iDroid project is a separate native Android compatibility project. Its kernel components cannot be embedded into or booted by a static GitHub Pages website.
