# ING Demo App - React Native (iOS)

This is the React Native version of the ING Demo Banking App with Optimizely Feature Experimentation integration. This app can run on iOS devices and simulators.

## Features

✅ **All features from the web app**:
- Dashboard with hero banner and account cards
- Accounts screen with detailed account information
- Transfer money between accounts
- Savings goals tracking

✅ **Optimizely Feature Flags**:
- `new_dashboard_layout` - Different grid layouts
- `checkout_button_color` - CTA button color variations
- `hero_banner_variant` - Hero banner style and size
- `show_savings_goals` - Toggle savings goals feature
- `enable_quick_transfer` - Quick transfer button
- `navigation_style` - Navigation variants

✅ **Auto-updating feature flags** (polls every 1 second)

✅ **Native iOS experience** with bottom tab navigation

## Setup Instructions

### 1. Install Dependencies

```bash
cd ing-demo-app-mobile
npm install
```

### 2. Configure Optimizely

1. Copy your Optimizely SDK key from the web app's `.env` file
2. Open `.env` in this project
3. Replace `YOUR_OPTIMIZELY_SDK_KEY` with your actual SDK key:

```
EXPO_PUBLIC_OPTIMIZELY_SDK_KEY=your_actual_sdk_key_here
```

### 3. Run on iOS

#### Option A: iOS Simulator (Requires Xcode)

```bash
npm run ios
```

#### Option B: Physical iOS Device (Easiest)

1. Install Expo Go app from the App Store on your iPhone
2. Run the development server:
   ```bash
   npm start
   ```
3. Scan the QR code with your iPhone camera
4. The app will open in Expo Go

### 4. Build for Production (Optional)

To create a standalone iOS app:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account
eas login

# Configure the build
eas build:configure

# Build for iOS
eas build --platform ios
```

## Project Structure

```
ing-demo-app-mobile/
├── src/
│   ├── config/
│   │   ├── optimizely.config.js   # Optimizely setup and feature flags
│   │   └── theme.js                # App theme (colors, spacing, etc.)
│   └── screens/
│       ├── DashboardScreen.js      # Home screen with feature flags
│       ├── AccountsScreen.js       # Account details
│       ├── TransferScreen.js       # Transfer money
│       └── SavingsScreen.js        # Savings goals
├── App.js                          # Main app with navigation and Optimizely
├── .env                            # Environment variables (SDK key)
└── package.json
```

## Key Differences from Web App

1. **Navigation**: Bottom tabs instead of top header navigation
2. **Styling**: React Native StyleSheet instead of styled-components
3. **Components**: React Native components (View, Text, TouchableOpacity) instead of HTML
4. **Environment Variables**: Uses `EXPO_PUBLIC_` prefix instead of `REACT_APP_`

## Testing Feature Flags

1. Make changes in your Optimizely dashboard
2. Within 1 second, the app will automatically update (no refresh needed!)
3. Watch the console for update notifications:
   - `✅ Optimizely SDK ready`
   - `🔄 Optimizely datafile updated!`

## Troubleshooting

### App won't start
- Make sure you're in the correct directory: `cd ing-demo-app-mobile`
- Try clearing the cache: `npm start -- --clear`

### Feature flags not working
- Check that your SDK key is correctly set in `.env`
- Verify the key starts with `EXPO_PUBLIC_`
- Restart the development server after changing `.env`

### Can't run on iOS Simulator
- Make sure Xcode is installed
- Open Xcode and install iOS Simulator if needed
- Try: `npx expo run:ios`

## Available Commands

```bash
npm start          # Start development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android (requires Android Studio)
npm run web        # Run in web browser
```

## Next Steps

1. **Deploy to App Store**: Use EAS Build to create production builds
2. **Add more screens**: Create additional banking features
3. **Customize theme**: Modify `src/config/theme.js` for your brand
4. **Add more flags**: Create additional feature flags in Optimizely

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Optimizely React SDK](https://docs.developers.optimizely.com/feature-experimentation/docs/react-sdk)
- [Expo Go App](https://expo.dev/client)

---

**Built with**:
- React Native + Expo
- Optimizely Feature Experimentation
- React Navigation
- Ionicons

Happy experimenting! 🚀
