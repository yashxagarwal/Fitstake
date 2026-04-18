# Deploying FitStake to Vercel

To deploy this app to Vercel, we've added the standard Vite build configuration (`package.json` and `vite.config.ts`). Vercel will automatically detect this and build your app.

## Method 1: Using GitHub (Recommended)
1. Push this entire project folder to a new repository on GitHub.
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **Add New...** > **Project**.
4. Import your GitHub repository.
5. Vercel will automatically detect **Vite**. Leave all build settings as default.
6. Click **Deploy**.

## Method 2: Using Vercel CLI
1. Install the Vercel CLI globally by running: `npm i -g vercel`
2. Open your terminal in this project folder.
3. Run the command: `vercel`
4. Follow the prompts to link and deploy.
5. To deploy to production, run: `vercel --prod`

## Why Vercel?
Because this app requires camera access (`<input capture="environment">`) and uses a Service Worker for the PWA installation on your Android device, it **must** be served over a secure HTTPS connection. Vercel provides this out of the box!