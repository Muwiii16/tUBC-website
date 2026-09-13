# Project Brief: tUB Chorale Website

## What this is
A website for the tUB Chorale (University of Batangas Chorale group), built by two collaborators. Showcases history, achievements, members, alumni, and includes a custom audition sign-up form.

## Decided stack — do not deviate without asking
- **Frontend:** React + Tailwind CSS (utility classes only, no compiler plugins beyond standard setup)
- **Hosting:** Vercel (free tier)
- **Audition backend:** Google Apps Script Web App — receives form POST, uploads the FB screenshot to a Google Drive folder, appends a row to a Google Sheet (with the Drive file link included)

## Pages to build
Home, History, Achievements, Members, Alumni, Auditions (info + form), Gallery, Contact.

## Audition form — exact fields (do not add/remove without confirming)
1. Full Name (First Name, Middle Initial, Last Name) — text, required
2. College Department/Strand — checkbox list: College of Allied Medical Sciences, College of Arts and Sciences, College of Business and Accountancy, College of Criminal Justice Education, College of Education, College of Engineering, College of Informations and Communications Technology, College of Nursing and Midwifery, College of Tourism and Hospitality Management, College of Technical Education, College of Law, ETEEAP, Humanities and Social Sciences, Accountancy Business and Management, Science Technology Engineering and Mathematics, Others (free text)
3. Program and Section — text, required (e.g. "AB Communication 1-1")
4. UB Mail — text, required
5. Complete Address — text, required
6. Active Phone Number — text, required
7. Active Facebook account link/Messenger — text, required, PLUS an image upload (max 10MB) of a screenshot of the account

Submission behavior: convert uploaded image to base64 client-side → POST JSON (all fields + base64 image) to the Apps Script Web App URL → script saves image to Drive, writes row to Sheet.

Audition info block to display above the form (static content, from the current live process):
- What to prepare: one (1) Tagalog song, one (1) English song
- Reminders: song choice must showcase voice quality; each song 1–2 minutes; performed strictly a cappella
- Where/When fields should be editable/configurable (currently: Room F-206, 2nd floor, F Building/Perez Hall; every Monday and Thursday, 5:30PM onwards) — treat these as data, not hardcoded copy, since schedule changes each term

## Branding
Logo, color palette, and photos already exist and should drive the site's visual theme — do not invent a new color scheme. If brand assets aren't yet in the repo, ask the user for them before finalizing the theme rather than guessing.

## Content status
History, Achievements, Members, and Alumni real content is NOT ready. Build these sections with clearly-marked placeholder content/data so it's a simple swap later — don't hardcode placeholder text in a way that's hard to find and replace (prefer a data file/array per section).

## Not yet finalized (confirm with user before implementing)
- Google Sheet ID and Drive folder ID for the backend (need to be created)
- Apps Script deployment URL
- Exact brand hex codes (extract from logo/photos once provided, or ask)
- Custom domain (currently defaulting to free Vercel subdomain)

## Working style notes
- Two non-technical-ish collaborators building this together — prefer clear, well-commented code over clever abstractions
- Keep the build modular by section/page so either collaborator can work on separate parts independently
