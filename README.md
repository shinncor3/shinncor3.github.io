# Shinn portfolio

Personal portfolio for Faith Kola-Olusa (Shinn): web projects, IT support experience, creative work and the Shinn SMP community.

Built with Claude and GitHub Copilot, and reviewed by Faith.

## Design

Concept: the site reads like a reviewed manuscript. A hand-drawn circle marks the words that matter, the same way a reviewer marks code before it ships.

- Fonts (self-hosted in `fonts/`): Newsreader for text, a serif with an editorial voice, and IBM Plex Mono for links and tool names.
- Colour tokens and contrast: text `#0F1A24` on `#F4F7F9` is 16.35:1, muted text `#46535F` is 7.33:1, accent `#0A5C73` is 6.99:1.
- Follows the Unvibe rules: no gradients, eyebrows, middot chips, decorative numbering or side borders.

## Run locally

Open `index.html` in a browser. It is static HTML and CSS with no build step.

## Publish with GitHub Pages

Under **Settings → Pages**, choose **GitHub Actions** as the source. The included workflow deploys on every push to `main`.
