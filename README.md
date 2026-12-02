# Ciftron — Portfolio Website

Static portfolio site for Ciftron's design & development partnerships. Plain HTML, CSS and JavaScript — no build step.

## Run locally

```bash
npx serve .
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Other**. Leave build command and output directory empty.
4. Deploy. Add your domain (e.g. `work.ciftron.com`) under **Settings → Domains**.

## Updating images

Images live in `images/` as `.webp`. They were cropped from the Canva design
"Ciftron — Design & Development Partnership Portfolio" with:

```bash
python3 scripts/crop_images.py <folder-of-canva-png-export> images/
```

Export the design from Canva as PNG (all pages) and name the files `0001.png` … `0028.png`.
