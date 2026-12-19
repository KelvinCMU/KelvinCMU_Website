# Quantitative research showcase

Use Node 24 and Python 3.12. From the repository root on Linux or macOS run

```sh
npm ci
python3 -m venv .venv
.venv/bin/pip install -r research/requirements.txt
npm run data
npm run dev
```

The site runs on port 3000. Edit the prose and math in content/*.mdx.
Use inline dollar signs for math or double dollar signs on separate lines
for display equations. Only import trusted MDX because it compiles to code.

Replace the synthetic quotes in research/generate.py with your own inputs.
Run npm run data and commit public/surface.json alongside the generator.
Rows correspond to months and columns to strikes expressed as percentages
of the forward. IV values are percentage points. Explorer controls the
view and download. VolatilityChart accepts a grid and view as props.

Run npm run build to type-check and prerender the site. Run npm start to
serve the build. For deployment, push to GitHub and import this repository
in Vercel using the Next.js preset and main as the production branch.
Vercel builds from the committed JSON. Python is only needed to refresh it.
