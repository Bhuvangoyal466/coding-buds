# Coding Buds

Live online coding classes for children aged 6–14: Scratch, Python, Web Development, Java and beginner AI, 1:1 or in small groups of maximum 4. Founded by Anjali Singla.

Website: https://www.codingbuds.com

## Stack

Astro (static output), Tailwind CSS v4, EmailJS for enquiries, deployed on Vercel.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/
```

## Where things live

| Change | File |
| --- | --- |
| Contact links, rating, student count, page title | `src/lib/site.ts` |
| Course cards, ages, colours | `src/lib/courses.ts` |
| Course page text | `src/lib/course-content.json` |
| Blog posts, FAQ, testimonials | `src/lib/site-data.ts` |
| Counters | `src/components/home/Stats.astro` |

Optional environment variables: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

## Contact

+91 77175 22189 · codingbuds7@gmail.com
