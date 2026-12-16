# kitsukidev.github.io

Source of my portfolio, live at **https://kitsukidev.github.io/**.

I build Minecraft networks, from gameplay to infrastructure: game modes, plugin frameworks, REST APIs, and the servers they run on. The site lists that work and the technologies behind it.

## What's on the page

- **Skills:** the technologies I use, grouped by layer (languages, Minecraft, data, backend, infrastructure, hardware). Each one shows how many projects on the page use it. Select one to filter the projects.
- **Work:** the projects, sorted into tabs: game modes, plugins, backend, infrastructure and personal projects.
- **Contact:** GitHub, Discord (the button copies my username) and email.

## Run it locally

The site is plain HTML, CSS and JavaScript, with no build step and no dependencies. Serve the folder with any static file server, for example:

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

## Project structure

```
index.html      the whole page, including the SVG icons and the map
css/style.css   styles (the main colour is the --brand variable)
js/main.js      Discord copy button, work tabs and the skills filter
img/            avatar and link preview image
```

## Adding a project or a skill

- **A project:** add an `<article class="card">` in the right category in `index.html`. Its `.tags` decide which skills it counts for.
- **A skill:** add a `<button class="chip">` in the skills column. Its `data-tags` attribute lists the project tags it matches, separated by `|`, for example `data-tags="Redis|Redis Sentinel"`. A skill that no project uses is shown, but it can't be selected.

## Deployment

GitHub Pages publishes the `main` branch as is. A push to `main` updates the site.

## Credits

- Typeface: [Raleway](https://fonts.google.com/specimen/Raleway), via Google Fonts
- Interface icons: [Phosphor](https://phosphoricons.com/) (MIT)
- Technology logos: [Simple Icons](https://simpleicons.org/) (CC0). Brand names and logos belong to their owners.
