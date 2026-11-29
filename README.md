# COMSSA Hackathon 2026 | Copilot Showcase

A four-solution portal created using GitHub Copilot, built with MkDocs and
published at https://codess-aus.github.io/COMSSA-Hackathon-2026/.

The full-card links open the HEARTBEAT, AEGIS, Akar and LUMEN websites in new
tabs. The portal includes responsive layouts, keyboard navigation, reduced-motion
support and light/dark/system appearance. System appearance works without
JavaScript; explicit preferences are saved locally when browser storage permits.
All images, fonts and scripts are served locally.

The top sharing banner links to https://aka.ms/COMSSA2026 and includes a local
SVG QR code encoding that exact URL. Its four-module white quiet zone stays
unchanged in both themes to keep it scannable.

## Local development

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m mkdocs serve
```

Build with `python -m mkdocs build --strict`. The generated `site/` directory
is ignored by Git. Pushes to `main` deploy through `.github/workflows/pages.yml`;
GitHub Pages must use **GitHub Actions** as its source.

## Updating the showcase

Edit the four entries in `mkdocs.yml` to update the destinations, descriptions
or image paths. The custom layout is in `theme/main.html`, with CSS and theme
controls in `docs/assets/`. Local WebP images are copied from the solution
repositories; their source paths and MIT licence notices are recorded in
`docs/image-credits.txt`.

These are speculative hackathon concepts, not deployed real-world interventions.
The original challenge brief is in `problemstatement.md`.