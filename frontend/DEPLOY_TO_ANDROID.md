# How to Deploy FitStake to your Android Device

To get the best native-like experience on your Android phone (including full-screen mode and direct camera access), this app has been configured as a **Progressive Web App (PWA)**.

Follow these steps to deploy and install it:

## Step 1: Host the Application
Because the app requires camera access (`<input capture="environment">`) and Service Workers, it **must** be served over HTTPS. You cannot just open the local HTML file on your phone.

You can host this folder for free using any static hosting provider:
- **Vercel:** Go to [vercel.com](https://vercel.com), log in, and drag-and-drop this project folder into their dashboard.
- **Netlify:** Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop this folder.
- **GitHub Pages:** Push this code to a GitHub repository and enable GitHub Pages in the settings.

## Step 2: Install on your Android Phone
1. Open **Google Chrome** on your Android device.
2. Navigate to the secure HTTPS URL where you hosted the app (e.g., `https://fitstake.vercel.app`).
3. Tap the **3-dot menu icon** in the top right corner of Chrome.
4. Tap **"Install app"** (or "Add to Home screen").
5. Confirm the installation prompt.

## Step 3: Use it like a Native App
- Go to your Android home screen or app drawer.
- You will see the **FitStake** icon.
- Tap it to launch. The app will open in full-screen mode without the browser URL bar, looking and feeling exactly like a native Android application.
- When you tap the "Open Camera" button, it will natively launch your Android camera app to complete your daily task!
