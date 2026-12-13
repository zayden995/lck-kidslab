# LCK Tech Kids Lab website

Marketing site for LCK Tech Kids Lab's hands-on STEM workshops. Visitors browse programmes and send a booking enquiry. There is no checkout.

Built with Astro and Tailwind CSS as a fully static site.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev       # http://localhost:4323
npm run build     # writes the site to dist/
npm run preview   # serves dist/ locally
```

## Add a programme

1. Copy a file in `src/content/programmes/` and rename it. **The filename becomes the web address**: `little-coders.md` is served at `/programmes/little-coders`.
2. Edit the details inside. `order` sets its position in lists.
3. Put its photos in `src/images/<filename without .md>/`, using the filenames listed in the programme file.

It then appears on the home page, programmes page, enquiry dropdown, footer and sitemap. The age and theme filters appear once there are more than 4 programmes.

Good to know:

- **Never rename a programme file once its QR code is printed.** The old address would stop working.
- `accent.main` fills buttons, `accent.highlight` fills chips. If `main` is too light to read as text on white, add a darker `accent.text`. The build stops with a message if a colour fails WCAG AA.
- `poster` is the full flyer (1086×1448 or the same shape), shown uncropped on cards. Without one, cards use the hero photo.
- Outcome icons are chosen by name from `src/lib/icons.ts`.
- Text below the closing `---` is optional and shows as an introduction under the hero.

## Photos

Photos live in `src/images/`, not `public/`, because Astro only resizes and compresses images inside `src/`. A placeholder with the expected filename and size shows until the file exists. Names must match exactly, including `.jpg` or `.png`. Other sizes work too, but are cropped to the same shape.

The home page's "Made by kids" photos are listed in `src/pages/index.astro`.

**Consent:** photos with identifiable children need consent from a parent or guardian before they are published (Singapore's Personal Data Protection Act, PDPA). Keep a record of it. If this GitHub repository is public, photos become public as soon as they are pushed, even before the site goes live.

## Settings

Everything is in `src/config.ts`:

| Setting | What to enter |
|---|---|
| `siteUrl` | The real domain, with no trailing slash |
| `form.endpoint` | Formspree: `https://formspree.io/f/your-id`. Web3Forms: `https://api.web3forms.com/submit` |
| `form.accessKey` | Web3Forms only: its public access key |
| `whatsappNumber` | Country code first, e.g. `65` then the number |
| `email` | Public contact email |
| `showTrustStrip` | `true` once `partners` or `testimonials` hold real, approved content |

Until `form.endpoint` is set, the form shows a notice and its button is disabled. Send yourself a test enquiry after setting it.

To link to the enquiry page with a programme already chosen, use `/enquire?programme=little-architects`.

## Deploy to Cloudflare Pages

1. Push the repository to GitHub.
2. In Cloudflare, create a Pages project and connect the repository.
3. Use build command `npm run build` and output directory `dist`. The Node version comes from `.nvmrc`.
4. Add your domain, set `siteUrl` to match, and push again.
5. Scan each flyer's QR code and check that it opens the right programme page.

## TODO before launch

To find the text placeholders, search `src/` for `TODO`.

**Settings (`src/config.ts`)**
- [ ] Site URL (currently `https://example.com`)
- [ ] Form endpoint
- [ ] WhatsApp number
- [ ] Contact email
- [ ] Partners and testimonials (optional, switched off)

**Home page (`src/pages/index.astro`)**
- [ ] FAQ: where in Singapore do you go?

**Little Architects (`src/content/programmes/little-architects.md`)**
- [ ] Full list of what you bring
- [ ] Venue: room size, power points, tables and chairs
- [ ] FAQ: are beginners welcome?
- [ ] FAQ: 3D pen safety and supervision

**Little Engineers (`src/content/programmes/little-engineers.md`)**
- [ ] Full list of what you bring
- [ ] Venue: room size, power points, tables and chairs
- [ ] FAQ: how many of the six projects fit in a session?
- [ ] FAQ: what do kids take home?
- [ ] FAQ: 2-hour or 3-hour session?

**Photos (`src/images/`)**

The current photos are crops from the two printed flyers, so they are small and look soft on large screens. Replace each with the original, keeping the same filename:
- [ ] `home/made-by-kids-1.jpg` to `made-by-kids-6.jpg` (1200×900): not added yet, so placeholders show
- [ ] `home/hero.jpg` (1600×1200)
- [ ] `hero.jpg` in both programme folders (1600×1000)
- [ ] `project-*.jpg` and `gallery-*.jpg` in both programme folders (1200×900). The six Little Engineers project pictures are the smallest, so start there
- [ ] Update the `alt` text in the programme files if a new photo shows something different
- [ ] Confirm parental consent for every child shown **before pushing to a public repository or deploying**

**Brand**
- [ ] **Replace the QR codes on both flyers.** In the supplied images they are smudged and do not scan. Once the domain is live, make real codes for `/programmes/little-architects` and `/programmes/little-engineers`, put them on the flyers, test them with a phone, then replace `poster.png` in each programme folder
- [ ] Confirm the name and tagline. The logo reads "LCK Kids Lab" with "Learning · Creativity · Knowledge", while the flyers and site text say "LCK Tech Kids Lab" with "Create · Code · Build · Innovate". The logo's own tagline is cropped off for now
- [ ] Choose one robot mascot (the flyers show two different ones). None is used yet
