# Farfield website

Five pages, one per menu item. The product, team, careers and contact pages share `assets/farfield.css` and `assets/farfield.js`:
- `index.html`: home (hero with the logo strip, problem, what we provide, how it works, why this is urgent, pilot cohort).
  It uses the November 8 layout, so its styles and scripts are inside the file rather than in `assets`: dark and light
  sections alternate, section labels are numbered, and the how it works steps stay pinned while their figures change on scroll.
- `product.html`: the platform (pick an app to see what Farfield records), the full how it works timeline, and security and access
- `team.html`: why we started Farfield, the founders, and a link to careers
- `careers.html`: the talent network form
- `contact.html`: the pilot cohort and contact details

The logo goes home. Examples use sample data from a synthetic research team.

## Update the live site
Commit the five HTML files and the `assets` folder to `main`. Wait a minute, then hard refresh withfarfield.com (Cmd+Shift+R).
`assets/poc.css` and `assets/beige.css` belonged to the old pages and are no longer used.

## Look and feel
The site matches the Farfield walkthroughs (farfield-demo.vercel.app). The look is set in `assets/farfield.css`.
- Colours: warm off-white page (#F7F7F4), near-black text (#0E1116), grey secondary text (#5A606A), hairline rules (#DDDDD6),
  one blue for links (#2447D6), and red for corrections (#B3261E). Change them in the `:root` block at the top of `assets/farfield.css`.
- Type: headings in Newsreader, everything else in Inter, served from `assets/fonts` (licences in `assets/fonts/LICENSES.txt`).
  Labels are small and in sentence case.
- Panels that show the product are white with a thin border; plain text sits on the page, separated by thin rules.
- The field of marks in the dark sections is drawn in `assets/farfield.js`. It bends around the pointer, ripples on click, pauses off screen,
  and is switched off for visitors who ask their device to reduce motion.

## Booking
"Apply for the pilot" in the menu opens `contact.html`. "Apply to join the cohort" on that page opens your Google Calendar
booking page in a new tab. To change it, search for `calendar.app.google` in `contact.html`.

## The Careers form
Submissions go nowhere until you connect a form. In `assets/farfield.js`, find `JOIN_ENDPOINT` near the bottom and paste your form URL
(see farfield-form-script.gs for the free Google Sheets setup). Until then, the form opens an email to contact@withfarfield.com.
