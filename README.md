# Super Bear Adventure Türkiye Edition

An original colorful 3D bear-adventure prototype built with Three.js and packaged for Android with Capacitor. It is inspired by third-person platform adventures and does not include proprietary Super Bear Adventure assets.

## Run locally
```bash
npm install
npm run dev
``

## Android build
```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
``

GitHub Actions builds a debug APK on pushes to `main`. Download it from the workflow run's Artifacts section.

## Current prototype
- Third-person bear character and follow camera
- Procedural village island, houses, trees, lake and hills
- Touch joystick, camera drag, jump and roll controls
- Collectible coins and a hidden key
- Local save / resume
- Offline gameplay after installation

Additional regions, polished animation, enemies, quests and boss encounters are planned for later milestones.