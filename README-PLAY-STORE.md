# Ashwood — Android project for Google Play

This folder is a complete Android Studio project. The game's source code is in `src/` (one file per
object, level chapter, screen…, see `src/README.md`). `npm run build` merges it into `www/index.html`,
which is also copied into the app at `android/app/src/main/assets/public/`.

- App name: **Ashwood**
- Package ID: **com.ashwoodgame.app**  ← permanent once you upload. To change it, see "Changing the package ID" below *before* your first upload.
- Version: 1.1 (versionCode 2)
- Landscape only, full-screen, screen stays awake while playing, no internet permission
- Android 7.0+ (minSdk 24), targets Android 16 (API 36) as Google Play requires for new apps

---

## 1. Install Android Studio (one time)
Download from https://developer.android.com/studio and install with the default options.
On first launch let it download the Android SDK (it does this automatically).

## 2. Open the project
1. Unzip this folder somewhere simple, e.g. `C:\Projects\ashwood-android` or `~/Projects/ashwood-android`.
2. Android Studio → **Open** → select the **`android`** folder inside it (not the outer folder).
3. Wait for "Gradle sync" to finish (bottom status bar). The first sync downloads build tools and can take 5–15 minutes.
   If it asks to upgrade the Android Gradle Plugin, choose **"Don't remind me"** for now.

## 3. Test it on your phone (recommended)
1. On your phone: Settings → About phone → tap **Build number** 7 times → back → Developer options → turn on **USB debugging**.
2. Connect the phone by USB, accept the prompt on the phone.
3. In Android Studio pick your phone in the device dropdown at the top and press the green ▶ **Run** button.

## 4. Create your signing key and the upload file (.aab)
1. **Build → Generate Signed App Bundle or APK…** → choose **Android App Bundle** → Next.
2. Under *Key store path* click **Create new…**
   - Save it somewhere safe **outside** the project, e.g. `Documents/keys/ashwood-upload.jks`
   - Set a password, alias `ashwood`, validity 25+ years, and fill in your name.
3. Next → choose **release** → **Create**.
4. When it finishes click **locate**. Your file is:
   `android/app/release/app-release.aab`

> ⚠️ **Back up the .jks key file and both passwords** (e.g. a USB drive + a password manager).
> Every future update of Ashwood must be signed with this same key. If you also enroll in
> *Play App Signing* (the default in Play Console), Google keeps the app-signing key and this
> file becomes your *upload key*, which Google support can reset if lost — but keep it safe anyway.

## 5. Publish on Google Play
1. Create a developer account at https://play.google.com/console (one-time US$25).
   New personal accounts must run a **closed test with at least 12 testers for 14 days** before
   they can publish to production — plan for that.
2. **Create app** → name *Ashwood*, Game, Free.
3. Fill in everything under **Policy → App content** and **Store presence** using `store/listing.md`
   (descriptions, content rating answers, data safety answers, graphics).
4. Host the privacy policy: put your email into `store/privacy-policy.html`, then publish it anywhere public
   (Google Sites, GitHub Pages, or ask Claude to publish it as a public page) and paste the link.
5. **Testing → Closed testing** → create a release → upload `app-release.aab` → add testers → roll out.
6. After the testing period: **Production** → create release → upload → submit for review.

## Updating the game later
1. Edit the files in `src/` (never `www/index.html` directly).
2. In a terminal in this folder: `npm install` (first time only) then `npm run sync`
   (builds `www/index.html` and runs `cap sync android`).
3. In `android/app/build.gradle` raise `versionCode` by 1 (2, 3, …) and set `versionName` (e.g. "1.1").
4. Generate a new signed bundle with the **same key** and upload it as a new release.

## Changing the package ID (only before the first upload)
Replace `com.ashwoodgame.app` with your own (e.g. `com.yourname.ashwood`) in:
`capacitor.config.json`, `android/app/build.gradle` (namespace + applicationId),
`android/app/src/main/res/values/strings.xml` (package_name, custom_url_scheme),
and move `MainActivity.java` to the matching folder under `android/app/src/main/java/` with its `package` line updated.
(Or ask Claude to do it for you.)

## What's in this folder
| Path | What it is |
|---|---|
| `src/` | The game's source, split into folders (see `src/README.md`) |
| `tools/build.js` | Merges `src/` into the single game file |
| `www/index.html` | The built game (generated, do not edit) |
| `backup/index-v1.0.html` | The original 1.0 game, kept for reference |
| `android/` | The Android Studio project (open this) |
| `node_modules/@capacitor/…` | Libraries the Android build needs (keep them) |
| `assets/` | Source images used to generate the icons and splash |
| `store/` | Play Store icon, feature graphic, screenshots, listing text, privacy policy |
