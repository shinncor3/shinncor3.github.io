# Shinn portfolio

Personal portfolio for Faith Kola-Olusa (Shinn): web projects, IT support experience, creative work and the Shinn SMP community.

Built with Claude and GitHub Copilot, and reviewed by Faith.

## Design

Concept: the site reads like a reviewed manuscript. A hand-drawn circle marks the words that matter, the same way a reviewer marks code before it ships.

- Fonts (self-hosted in `fonts/`): Newsreader for text, a serif with an editorial voice, and IBM Plex Mono for links and tool names.
- Colour tokens and contrast: dark grey `#1A1B1F` ground with purple accents. Text `#ECECF1` is 14.61:1, muted text `#A9AAB5` is 7.46:1, accent `#B79CFF` is 7.55:1, white on the button purple `#6D3FE0` is 6.11:1.
- Follows the Unvibe rules: no gradients, eyebrows, middot chips, decorative numbering or side borders.

## Run locally

Open `index.html` in a browser. It is static HTML and CSS with no build step.

## Publish with GitHub Pages

Under **Settings → Pages**, choose **GitHub Actions** as the source. The included workflow deploys on every push to `main`.
