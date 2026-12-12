# Triple JDC Trucking Services: UI Redesign

Clickable, installable prototype of the redesigned high-fidelity mockups (S-01 to S-09) for the Trucking Management System. It is built with plain HTML, CSS and JavaScript, with no build step and no dependencies. All data is sample data stored in the browser.

**Design:** navy and blue with yellow for main actions, green and amber status badges, large touch targets, and a bottom tab bar on phones.

## Run it locally
1. Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
2. Log in as:
   - `ben`: Owner (sees Fleet and Backup)
   - `liza`: Operations Assistant
   - any password works

## Host on GitHub Pages
1. Push the files to the top level of a public repo (`index.html` must be at the root).
2. Go to Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
3. Open `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Install on a phone or desktop
Open the Pages link, then choose **Add to Home Screen** (Chrome, Safari) or **Install app** (desktop Chrome and Edge). After the first visit the app also opens offline. Installing needs the https link; it does not work when files are opened from a computer.

## Screens
| ID | Screen | File | Who can open it |
|---|---|---|---|
| S-01 | Login | `index.html` | Everyone |
| S-02 | Dashboard | `dashboard.html` | Owner, Assistant |
| S-03 | New Trip | `new-trip.html` | Owner, Assistant |
| S-04 | Trip Records | `records.html` | Owner, Assistant |
| S-05 | Monthly Summary | `summary.html` | Owner, Assistant |
| S-06 | Fleet and Users | `fleet.html` | Owner only |
| S-07 | Backup and Restore | `backup.html` | Owner only |
| S-08 | Mobile Home | `mobile-home.html` | Phone design |
| S-09 | Mobile New Trip | `mobile-new-trip.html` | Phone design |

S-01 to S-07 are responsive: below 760 px wide the sidebar becomes a bottom tab bar and forms use one column. S-08 and S-09 are dedicated phone screens. On a computer they appear inside a phone frame with their figure captions; on a real phone they fill the screen.

## Features
- Net income is computed as you type: fare, less the 20% commission (Lalamove only), plus tips, less fuel and other expenses.
- Input checks: odometer end not lower than start, fare above 0, a valid mobile number, and required customer and address.
- Records can be filtered by date, booking type and customer.
- Unsynced trips are labeled in words ("Pending sync") as well as color, and "Sync now" marks them synced.
- Monthly Summary totals by booking type, with Export PDF through the browser's print dialog.
- Backup and Restore is a demo: Restore asks for confirmation but does not change data.

## Project structure
```
index.html              S-01 Login
dashboard.html          S-02 Dashboard
new-trip.html           S-03 New Trip
records.html            S-04 Trip Records
summary.html            S-05 Monthly Summary
fleet.html              S-06 Fleet and Users
backup.html             S-07 Backup and Restore
mobile-home.html        S-08 Mobile Home
mobile-new-trip.html    S-09 Mobile New Trip
style.css               Styles for S-01 to S-07
phone.css               Styles for S-08 and S-09
app.js                  Shared data, calculations and navigation
sw.js                   Service worker (offline support)
manifest.webmanifest    Install settings
icon.svg                App icon
```

## Reset the sample data
Sample trips, users and backups are kept in the browser's local storage. To reset them, clear the site data in the browser settings.

## Notes
- This is a front-end prototype. Nothing is sent to a server, and the login is for demonstration only.
- Sample names and amounts are not real client records. 
