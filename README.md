# ChatSBA

ChatSBA is an original 3D bear-adventure prototype built with Three.js and packaged for Android with Capacitor. It uses original procedural game graphics.

## Run locally
```bash
npm install
npm run dev
```

## Android build (Java 21)
```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

GitHub Actions builds a debug APK on pushes to `main`. Download it from the workflow run's Artifacts section.

## Current build
- ChatSBA title and Android app name
- Third-person bear character and follow camera
- Touch joystick with conventional up/forward and down/back movement
- Reversed camera swipe direction
- Jump, roll, collectible coins, three save slots
- Ayı Köyü hub, Kaplumbağa Köyü, Kar Vadisi and Beemothep Çölü
- 3 base hearts; Capitale grants up to 6 hearts in Ayı Köyü

This is an evolving prototype; further art, animation, world detail, enemies, quests and gameplay systems still need development.
