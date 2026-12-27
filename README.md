# The University of Batangas Chorale Website

A website for The University of Batangas Chorale (tUBC). It introduces the group and gives students one place to sign up for auditions.

> **Status: in development.** The layout and audition form are built. The history, achievements, members, alumni and gallery sections still use placeholder content, and the form is not connected to its backend yet.

## Features

- A responsive one-page site with Home, History, Achievements, Members, Alumni, Auditions, Gallery and Contact sections
- Navigation that highlights the section you are reading as you scroll
- An audition form for college and senior high school students, with matching department or strand choices, required-field checks and an image upload with a preview and a 10 MB limit
- A Study Audio section that points members to free tools for turning sheet music into practice tracks
- Text, schedules and lists kept in data files, so they can be updated without touching the layout

## Built with

- React and JavaScript
- Tailwind CSS
- Vite

## Running it locally

You need a current version of Node.js (22.12 or newer).

```sh
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Previews the built site |
| `npm run lint` | Checks the code with Oxlint |

### Connecting the audition form

The form sends its data to a Google Apps Script web app, which is planned to save entries to Google Sheets and images to Google Drive. Once that is deployed, copy `.env.example` to `.env` and set its URL:

```sh
VITE_APPS_SCRIPT_URL=your-apps-script-url
```

Until then, the form shows a message saying it is not connected.

## Updating the content

| To change | Edit |
|---|---|
| Audition schedule, requirements and department lists | `src/data/auditionConfig.js` |
| Group history | `src/data/history.js` |
| Achievements | `src/data/achievements.js` |
| Current members | `src/data/members.js` |
| Alumni | `src/data/alumni.js` |
| Gallery photos | `src/data/gallery.js` |

## Team

Built by a 2-member team. Developer: Luigi Gonzales ([@Muwiii16](https://github.com/Muwiii16))
