<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a54a131a-4693-4bd1-9598-6df904bbb811

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key (copied from `.env.example`).
3. Run the app:
   `npm run dev`

## Deployment (GitHub Actions)

This repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) setup to automatically build and deploy this Vite app to GitHub Pages.

To launch online:
1. Push your code to the `main` branch.
2. Go to your repository settings > Pages.
3. Under "Build and deployment", choose **GitHub Actions** as the source.
4. The site will automatically deploy to your `<username>.github.io/<repo-name>` URL whenever you push to `main`. Note: If deploying to a subdirectory, be sure to update `base` in `vite.config.ts`.

## .gitignore Setup
The `.gitignore` has been updated to omit:
- Node modules, build (`dist`), and coverage directories.
- Editor config and cache (`.vscode`, `.idea`, `.DS_Store`).
- Log files (`*.log`).
- Private env secrets (keeps `.env.example` but ignores `.env.local`, `.env`, etc).
