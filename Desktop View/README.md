# Triple JDC Trucking Services: UI redesign

Clickable, installable prototype of the high-fidelity mockups (S-01 to S-09). Plain HTML, CSS and JavaScript, with no build step. Data is sample data stored in the browser.

## Run it
- Open `index.html`, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
- Log in as `ben` (Owner: sees Fleet and Backup) or `liza` (Operations Assistant), with any password.

## Host on GitHub Pages
Push this folder to a repo, then Settings → Pages → deploy from the `main` branch. Open the Pages link on a phone and choose "Add to Home Screen" (or Install on desktop Chrome/Edge). It then works offline.

## Screens
| ID | File |
|---|---|
| S-01 Login | `index.html` |
| S-02 Dashboard / S-08 Mobile Home | `dashboard.html` |
| S-03 New Trip / S-09 Mobile New Trip | `new-trip.html` |
| S-04 Trip Records | `records.html` |
| S-05 Monthly Summary | `summary.html` |
| S-06 Fleet and Users (Owner) | `fleet.html` |
| S-07 Backup and Restore (Owner) | `backup.html` |

Below 760 px wide the sidebar becomes a bottom tab bar and forms use one column, so the same files serve as the phone design.
