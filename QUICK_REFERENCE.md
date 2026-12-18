# Quick Reference - Android Commands

## 🚀 Quick Start

### Open in Android Studio
```bash
npm run android:open
```

### Build & Sync Web Assets
```bash
npm run android:sync
```

### Build Release APK
```bash
npm run android:build
```

## 📱 Common Workflows

### Development Workflow
1. Make changes to web code
2. Run: `npm run android:sync`
3. Test in Android Studio or device

### First Time Setup
1. Install Android Studio
2. Install JDK 17+
3. Run: `npm run android:open`
4. Click "Run" in Android Studio

### Create Production APK
See detailed instructions in `ANDROID_BUILD.md`

## 📂 Output Locations

- **Unsigned APK**: `android/app/build/outputs/apk/release/app-release-unsigned.apk`
- **Signed APK**: `android/app/build/outputs/apk/release/app-release.apk`
- **Debug APK**: `android/app/build/outputs/apk/debug/app-debug.apk`

## ⚙️ Configuration Files

- `capacitor.config.ts` - App configuration
- `android/app/build.gradle` - Build settings
- `android/app/src/main/AndroidManifest.xml` - Permissions & settings

## 🔧 Troubleshooting

### Build fails?
```bash
cd android
gradlew clean
cd ..
npm run android:sync
```

### White screen?
```bash
npm run build
npx cap sync android
```

### Need to update?
```bash
npm run android:sync
```

---
For detailed instructions, see `ANDROID_BUILD.md`
