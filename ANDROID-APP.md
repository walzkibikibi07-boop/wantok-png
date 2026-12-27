# WANTOK PNG Android app and PWA

## PWA
The site uses `manifest.webmanifest` and `sw.js` for installation and a small offline app shell. The service worker does not cache Supabase/API data or user sessions. It caches only the app shell and same-origin static assets.

After the feature branch is merged and GitHub Pages publishes it:
1. Open https://walzkibikibi07-boop.github.io/wantok-png/ in Chrome on Android.
2. Open Chrome's menu and choose **Install app** or **Add to Home screen**.
3. Launch WANTOK PNG from the new home-screen icon.

## Android APK
The `android-wrapper` project is a native Android WebView shell for the existing live website. It includes back navigation, file picking for photo/video uploads, and runtime camera/microphone permission handling for supported live features.

A GitHub Actions workflow builds a **debug APK for testing** and publishes it as an Actions artifact. It is not a Play Store-signed release. To retrieve it, open the repository's Actions tab, select **Build WANTOK PNG Android APK**, open the successful run, and download the `wantok-png-android-debug-apk` artifact.

## Important
The APK loads the existing website over HTTPS. Existing Supabase authentication and data remain hosted by the current services; this change does not migrate, reset, or alter database tables, accounts, or secrets. The PWA and Android wrapper need internet for live community and database features.
