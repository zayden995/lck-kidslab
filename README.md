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

It then appears as a row on the home page and programmes page, and in the enquiry dropdown, footer and sitemap. The age and theme filters appear once there are more than 4 programmes.

Good to know:

- **Never rename a programme file once its QR code is printed.** The old address would stop working.
- `accent.main` fills buttons, `accent.highlight` fills chips. If `main` is too light to read as text on white, add a darker `accent.text`. The build stops with a message if a colour fails WCAG AA.
- `price` is shown as written, e.g. `"$NN per child"`. While it starts with `TODO` it shows as a dashed box.
- `gallery` lists the workshop photos. The first six show in the programme's row on the home page (swipeable on phones); the programme page shows them all.
- `poster` is the full flyer (1086×1448 or the same shape), shown uncropped under "The flyer" on the programme page.
- Outcome icons are chosen by name from `src/lib/icons.ts`.
- Text below the closing `---` is optional and shows as an introduction under the hero.

## Photos

Photos live in `src/images/`, not `public/`, because Astro only resizes and compresses images inside `src/`. A placeholder with the expected filename and size shows until the file exists. Names must match exactly, including `.jpg` or `.png`. Other sizes work too, but are cropped to the same shape.

The home page's photo wall (`mosaic`) and "Made by kids" photos are listed in `src/pages/index.astro`. The "Inside a workshop" photos are in `src/components/InsideWorkshop.astro`. The logos are in `src/images/brand/`: dark lettering for white backgrounds, white lettering for photos and the footer.

The client's original photos, logos and design reference sit in the project folder but are ignored by Git. The site uses resized copies (longest side 1600px) with location and camera data removed. To add more, do the same: resize, strip metadata, then put them in `src/images/`.

**Consent:** photos with identifiable children need consent from a parent or guardian before they are published (Singapore's Personal Data Protection Act, PDPA). Keep a record of it. If this GitHub repository is public, photos become public as soon as they are pushed, even before the site goes live.

## Settings

Everything is in `src/config.ts`:

| Setting | What to enter |
|---|---|
| `siteUrl` | The real domain, with no trailing slash |
| `form.endpoint` | Formspree: `https://formspree.io/f/your-id`. Web3Forms: `https://api.web3forms.com/submit` |
| `form.accessKey` | Web3Forms only: its public access key |
| `phone` | Shown in the form and footer, and dialled when tapped |
| `whatsappNumber` | Country code first, e.g. `65` then the number. Currently the same as `phone`. Shows a round WhatsApp button at the bottom right of every page, and the button in "Not sure which one?" |
| `email` | Public contact email |
| `testimonials` | Quotes for "What parents say". Placeholders show until replaced; only use real quotes, with permission |
| `showPartners` | `true` once `partners` holds real, approved names |

Until `form.endpoint` is set, the form shows a notice and its button is disabled. Send yourself a test enquiry after setting it.

To link to the enquiry page with a programme already chosen, use `/enquire?programme=little-architects`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, add a new project and import the repository. Vercel detects Astro: build command `npm run build`, output directory `dist`. Set the Node.js version to 22.x or newer in the project settings.
3. `vercel.json` sets `cleanUrls` and `trailingSlash: false`, so `/programmes/little-architects` loads without `.html` and without a redirect. Keep both settings: the flyer QR codes rely on them.
4. Every push to `main` deploys again. Add your domain, set `siteUrl` in `src/config.ts` to match, and push again.
5. Open `/programmes/little-architects` and `/programmes/little-engineers`, then scan each flyer's QR code and check that it opens the right programme page.

Vercel's free Hobby plan is for non-commercial use only. A client's business site needs the Pro plan.

## TODO before launch

To find the text placeholders, search `src/` for `TODO`.

**Settings (`src/config.ts`)**
- [ ] Site URL: currently the Vercel address `https://lck-kidslab.vercel.app`; change it once there is a real domain
- [ ] Form endpoint
- [ ] Confirm the WhatsApp number is the same as the phone number (+65 8856 7338)
- [ ] Three parent quotes for "What parents say" (placeholders show now)
- [ ] Partners (optional, switched off)

**Home page (`src/pages/index.astro`)**
- [ ] FAQ: where in Singapore do you go?

**Little Architects (`src/content/programmes/little-architects.md`)**
- [ ] Price
- [ ] Full list of what you bring
- [ ] Venue: room size, power points, tables and chairs
- [ ] FAQ: are beginners welcome?
- [ ] FAQ: 3D pen safety and supervision

**Little Engineers (`src/content/programmes/little-engineers.md`)**
- [ ] Price
- [ ] Full list of what you bring
- [ ] Venue: room size, power points, tables and chairs
- [ ] FAQ: how many of the six projects fit in a session?
- [ ] FAQ: what do kids take home?
- [ ] FAQ: 2-hour or 3-hour session?

**Photos (`src/images/`)**

Workshop photos are the client's originals. The project pictures (`project-*.jpg`) and flyers are still crops from the printed flyers:
- [ ] `project-*.jpg` in both programme folders (1200×900). The six Little Engineers project pictures are the smallest, so start there
- [ ] Update the `alt` text in the programme files if a new photo shows something different
- [ ] Keep a record of parental consent for every child shown

**Brand**
- [ ] **Replace the QR codes on both flyers.** In the supplied images they are smudged and do not scan. Once the domain is live, make real codes for `/programmes/little-architects` and `/programmes/little-engineers`, put them on the flyers, test them with a phone, then replace `poster.png` in each programme folder
- [ ] Confirm the tagline. The logo says "Learning · Creativity · Knowledge"; the flyers say "Create · Code · Build · Innovate". The name is settled as "LCK Tech Kids Lab"
- [ ] Choose one robot mascot (the flyers show two different ones). None is used yet
