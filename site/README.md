# Resonance documentation

The [documentation site](https://royben.github.io/Resonance/) is published from the main branch, under `docs/`. No server or external search API is required.

Edit the guides in `site/content.mjs`, the C# snippets in `site/examples/`, and the layout in `site/build.mjs`, `site/style.css` or `site/app.js`. Run these commands from the repository root with Node.js 20 or newer.

```sh
npm ci --prefix site
npm run build --prefix site
```

Commit the source changes and the regenerated `docs/` files together. If you remove a guide, remove its generated directory too. Keep the project path and Google verification tag in the template when updating the site.

The quickstart, TCP, UDP, RPC, named pipe and shared memory examples are console programs. The other files are factories for use in an application. Each guide lists its package dependencies and build or run instructions. The named pipe and shared memory examples require Windows.

When a new NuGet release is available, update the version in the generator, check the examples against that release and rebuild. Package tags and descriptions live in the individual project files.
