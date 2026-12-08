# Deployment

## Live project

[https://nexora-new-seven.vercel.app/](https://nexora-new-seven.vercel.app/)

## Vercel settings

This project uses Vite. Vercel should use the following build settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The root `vercel.json` includes a rewrite so client-side routes load the app correctly when opened directly.
