# Coding Buds website

Astro 7 static site with Tailwind CSS v4. No React: interactivity is small vanilla scripts inside components.

- `npm run dev`, `npm run build` (output in `dist/`)
- Shared facts (ages, stats, contact links) live in `src/lib/site.ts`. Change them there.
- Images live in `src/assets/images` and are optimised at build time through `components/Img.astro`.
