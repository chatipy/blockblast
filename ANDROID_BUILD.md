# Android Build Instructions

## Prerequisites

1. **Java Development Kit (JDK)**: Install JDK 17 or later
2. **Android Studio**: Download and install from [https://developer.android.com/studio](https://developer.android.com/studio)
3. **Android SDK**: Install via Android Studio (SDK Platform 34 or later)
4. **Gradle**: Comes bundled with the project

## Project Information

- **Package Name**: `com.siteliv.gameblockblast`
- **App Name**: Block Puzzle Blast
- **Version**: 1.0 (versionCode: 1)

## Build Commands

### 1. Sync Web Assets to Android
```bash
npm run android:sync
```
This command builds the web app and syncs it to the Android project.

### 2. Open in Android Studio
```bash
npm run android:open
```
This opens the Android project in Android Studio where you can:
- Run the app on an emulator or physical device
- Build signed APKs
- Debug the application

### 3. Build Release APK (Command Line)
```bash
npm run android:build
```
This builds a release APK. The output will be at:
`android/app/build/outputs/apk/release/app-release-unsigned.apk`

## Manual Build Steps

### Development Build

1. Build the web app:
```bash
npm run build
```

2. Sync to Android:
```bash
npx cap sync android
```

3. Open in Android Studio:
```bash
npx cap open android
```

4. In Android Studio:
   - Click "Run" → "Run 'app'" or press Shift+F10
   - Select your device/emulator

### Production Build

#### Option 1: Using Android Studio (Recommended)

1. Open the project in Android Studio:
```bash
npm run android:open
```

2. Generate a signed APK:
   - Go to **Build** → **Generate Signed Bundle / APK**
   - Select **APK**
   - Create a new keystore or use an existing one
   - Fill in the keystore information
   - Select **release** build variant
   - Click **Finish**

3. The signed APK will be at:
   `android/app/release/app-release.apk`

#### Option 2: Using Command Line

1. Create a keystore (first time only):
```bash
keytool -genkey -v -keystore my-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias my-key-alias
```

2. Create `android/key.properties`:
```properties
storePassword=your_store_password
keyPassword=your_key_password
keyAlias=my-key-alias
storeFile=../my-release-key.jks
```

3. Update `android/app/build.gradle` to use the keystore (add before `android` block):
```gradle
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file('key.properties')
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
```

4. Update the `signingConfigs` in `android` block:
```gradle
android {
    ...
    signingConfigs {
        release {
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
            storeFile keystoreProperties['storeFile'] ? file(keystoreProperties['storeFile']) : null
            storePassword keystoreProperties['storePassword']
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

5. Build the signed APK:
```bash
cd android
gradlew assembleRelease
```

6. The signed APK will be at:
   `android/app/build/outputs/apk/release/app-release.apk`

## Testing on Device

### Via USB Debugging

1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect your device via USB
4. Run:
```bash
npm run android:sync
npx cap run android
```

### Via APK Installation

1. Build the APK (see above)
2. Transfer the APK to your device
3. Install it (you may need to enable "Install from Unknown Sources")

## Troubleshooting

### Gradle Build Fails
- Make sure you have JDK 17 or later installed
- Check that `JAVA_HOME` environment variable is set correctly
- Try cleaning the build:
  ```bash
  cd android
  gradlew clean
  ```

### App Crashes on Launch
- Check Android Studio Logcat for error messages
- Ensure all web assets are properly synced:
  ```bash
  npm run android:sync
  ```

### White Screen on Launch
- Check that the `dist` folder exists and contains built files
- Verify `capacitor.config.ts` has correct `webDir: 'dist'`
- Clear app data and reinstall

## Updating the App

After making changes to the web code:

1. Rebuild and sync:
```bash
npm run android:sync
```

2. Rebuild the APK or run from Android Studio

## App Configuration

The app configuration is in `capacitor.config.ts`:
- Change app name, package ID, or other settings there
- After changes, run `npx cap sync android`

## Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/guide)
- [Capacitor Android Documentation](https://capacitorjs.com/docs/android)
