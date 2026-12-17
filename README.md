# Anushka Garg | Portfolio

Use Node.js 22.13+ or Node 24. Open the extracted portfolio folder in VS Code and run `npm start` in its terminal. Visit http://127.0.0.1:3000 and stop with Control+C. No npm install or database setup needed. Some Node versions print an experimental SQLite warning.

## Customize

- Edit frontend/index.html for your introduction and skills. Check the education details before publishing.
- Edit backend/projects.json and refresh the page. Copy an existing object and keep the category as Full stack or Frontend for filtering.
- frontend/style.css controls colors and responsive layouts. frontend/app.js draws the animation and handles filtering and form submission.
- backend/server.mjs serves the frontend and GET /api/projects. POST /api/contact accepts JSON with name, email and message.

## Read messages

Run `npm run inbox` in another terminal in the same folder. Messages stay in backend/inbox.db and do not trigger email. Keep this file private and out of Git.

This local build listens on loopback. For public hosting use a Node server with persistent disk, HTTPS reverse proxy and per-client rate limiting at the proxy. Review the built-in IP limit for your proxy configuration. Static hosting alone cannot run this backend.
