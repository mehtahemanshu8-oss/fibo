# OnsaFX Marketing Site Prototype

This repository contains a Vite + React implementation of the redesigned OnsaFX homepage.

## Previewing the Page Locally

1. Install dependencies:
   ```bash
   cd app
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the printed local URL (defaults to http://localhost:5173/) in your browser to preview the page. The interface includes light/dark theme toggles and the localized navigation requested by Dila.

### Production Build

To create an optimized build, run:
```bash
npm run build
```
The output will be emitted to `app/dist`.

## Additional Notes

- The navigation menus open on click or keyboard focus and can be dismissed with the Escape key.
- Language selection and theme toggling controls are found in the top-right corner of the navigation bar.

