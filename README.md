# 2027 planners

One page per friend, built from the answers they gave in the "Your 2027 Planner" Google Form.

- `assets/planner.css` and `assets/planner.js` are shared by every new page. Change them once and every page built from the template changes.
- `_template/index.html` is the blank page. Each friend gets a copy with their own settings block.
- `lacey/` is Frema's page. It was made before the template and stays exactly as it is, as a single file.

## Making a new friend's page

1. Name the folder with their first name (or the name they go by) in lower case, for example `grace`. If two friends share a name, add a letter, like `grace-a`.
2. Copy `_template/index.html` into that folder as `index.html`.
3. Edit the `window.PLANNER = { ... }` block near the top, using their form answers:
   - `name`: what they want to be called. `word`: their word for 2027.
   - `slug` and `storageKey`: their short name, and their short name plus `27:`. The key must be different for every friend, or two pages opened on one phone would share ticks.
   - `colors`: from their favourite colours and light or dark choice. Keep light text on dark grounds, or the reverse, so it stays readable.
   - `habits`: the habits they ticked, each as `[name, short line, icon]`.
   - `goals`: each goal with a tracker. `calm`, `letgo` and `respond` come from the daily check-in. `months` gives a tap for each month they worked on it, which suits goals like travel or money.
   - `focus`: the life areas they said matter most, rated each month.
   - Switch cards on or off with `respond`, `letGo` and `savings`. Use `verse: "none"` to hide the daily verse, or give `quotes` instead.
   - `fixedDates`: dates to count down to. Leave birthdays off: each friend adds their own on the page, and it stays on their phone.
   - `photos`: optional. Put the image files in their folder and list them. Use places and things, not photos of people, because the page is open to anyone with the link.
     They show as polaroids on the Vision tab, before one drawn polaroid for their word, each goal and each focus area. The friend can also add their own photos there; those stay on their phone and never go online.
4. Change the `<title>` and `apple-mobile-web-app-title` lines to their name.
5. Push to `main`. Their page is then at `https://huzey00.github.io/<folder>/` (this project is meant to be named `huzey00.github.io`, which puts pages at the top of that address) once GitHub Pages is switched on.

## Privacy

The page holds no private details. Everything a friend ticks or types stays in their own browser. `robots.txt` and a `noindex` tag keep the pages out of search engines. The project's file list is public once the repository is, so anyone who opens it on GitHub can see the folder names.

## Design rules

Follow the Unvibe house rules already used here: flat colours, no gradients, gold or the friend's accent only for done states and the main button, taps at least 44px, quiet motion, and readable contrast.

## Layout

Every page opens like an app: a greeting header over the night-ocean scene, then four tabs (Today, Progress, Savings, Vision). Tabs sit in a bar at the bottom on a phone and in a side menu on a laptop. Setting `savings: false` removes the Savings tab.
