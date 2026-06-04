# Eric Liu — Personal Site

A clean, premium personal-brand site. Apple-inspired light design with one
signature touch: a quiet animated atmosphere + kinetic hero. Built with
Next.js, TypeScript, and Tailwind CSS. Deployable to Vercel with zero config.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Editing content

**All copy and links live in one file:** [`src/content/site.ts`](src/content/site.ts).

- Name, email, hero headline/subline
- About paragraphs
- Focus areas (`interests.items`)
- Projects (`projects.items` — title, blurb, `status`, optional `href`)
- Social links (`contact.socials` — replace the `#` placeholders with real URLs)
- Nav links

You rarely need to touch the components — just edit the data.

### Adding a portrait

`src/components/About.tsx` has a reserved square slot (currently a placeholder).
Drop an image into `public/` and replace the placeholder `div` with a Next.js
`<Image>`.

## Project structure

```
src/
  app/
    layout.tsx     # fonts, metadata
    page.tsx       # section composition
    globals.css    # design tokens + signature atmosphere/grain
  components/       # Nav, Hero, About, Interests, Projects, Contact, Footer,
                    # plus Section + Reveal (reusable shells)
  content/site.ts   # all editable content
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it on [vercel.com/new](https://vercel.com/new) — it auto-detects Next.js.
3. Deploy. No environment variables required.

Update `metadataBase` in `src/app/layout.tsx` to your real domain when you have one.
