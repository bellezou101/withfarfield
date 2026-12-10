# Farfield website

Three pages: `index.html` (home), `product.html`, and `team.html` (Careers).
Everything the pages need is inside the files, apart from the favicon and share image in `assets`.

## Update the live site
1. In your GitHub repo, click Add file > Upload files.
2. Drag in `index.html`, `product.html`, `team.html`, and the `assets` folder (including `assets/fonts`). Leave `CNAME` alone.
3. Commit. Wait a minute, then hard refresh withfarfield.com (Cmd+Shift+R).
4. Optional clean-up: in the repo's `assets` folder, the old photos, fonts, and screenshots are no longer used and can be deleted.

## Home page (rebuilt after John's meeting)
`index.html` keeps all of its styles and scripts inside the file and loads only `assets/fonts`, `lockup_light.png` and the favicons.
Sections, in order: hero, problem, what we provide (visibility and recommendations), platform (pick an app to see what Farfield
records), how it works (a timeline that follows the scroll through capture, cluster, fix and verify), why this is urgent,
security and access (a sample company settings panel), the pilot cohort, and the team.
Examples on the page use sample data from a synthetic research team.

## Look and feel
The site matches the Farfield walkthroughs (farfield-demo.vercel.app). On `product.html` and `team.html` the look is set in
`assets/poc.css`, loaded last, after each page's own styles and `assets/beige.css`. The home page uses the same colours and type.
- Colours: warm off-white page (#F7F7F4), near-black text (#0E1116), grey secondary text (#5A606A), hairline rules (#DDDDD6),
  one blue for links (#2447D6), and red for corrections (#B3261E). Change them in the `:root` block at the top of `assets/poc.css`.
- Type: headings in Newsreader, everything else in Inter, served from `assets/fonts` (licences in `assets/fonts/LICENSES.txt`).
  Labels are small and in sentence case.
- Panels that show the product are white with a thin border; plain text sits on the page, separated by thin rules.
- The field of marks in the hero is drawn in the page script. It bends around the pointer, ripples on click, pauses off screen,
  and is switched off for visitors who ask their device to reduce motion.

## Booking
The "Apply for the pilot" buttons in the menus jump to the pilot cohort section on the home page; the other "Apply" buttons open your Google Calendar booking page in a new tab.
To change it, search for `calendar.app.google` in the three HTML files.

## The Careers form
Submissions go nowhere until you connect a form. In `team.html`, find `JOIN_ENDPOINT` near the bottom and paste your form URL
(see farfield-form-script.gs for the free Google Sheets setup). Until then, the form opens an email to hello@withfarfield.com.
