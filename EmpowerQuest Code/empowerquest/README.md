# EmpowerQuest

A one-page Next.js progressive web app with a daily checklist. Progress is saved in the browser and each local calendar day starts with a fresh checklist.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Try installation and offline mode

```sh
npm run build
npm start
```

Open http://localhost:3000 while online. Wait for the service worker to activate, then use your browser's install option if available. To test offline mode, disable the network in browser developer tools and reload the homepage. The service worker is registered in production builds. A hosted app needs HTTPS for service workers.

## Version control

Commit the source files and the npm lockfile. The included .gitignore excludes dependency and build directories.
