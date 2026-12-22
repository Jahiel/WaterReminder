# WaterReminder

A React Native app meant to help you drink enough water through the day.

**This is an early prototype.** It currently shows an animated wave that follows the tilt of the phone. The interface text is in French.

## Status

| Feature | State |
|---|---|
| Wave animation driven by the accelerometer | Implemented |
| Onboarding screens with a rising water level | Written, but not connected to the app |
| Home screen | Placeholder text |
| Regular reminders | Not started |
| Intake tracking and statistics | Not started |
| Unlocking the phone with a photo of your glass or bottle | Not started |

A development build always shows the wave. A release build shows it on the first launch, then the home screen.

## Stack

- React Native 0.78 and TypeScript
- Reanimated and react-native-svg for the animation
- react-native-sensors for the accelerometer
- AsyncStorage to remember the first launch

## Getting started

You need Node.js 20 and the [React Native environment](https://reactnative.dev/docs/set-up-your-environment) for Android or iOS. Use a physical device to see the wave react to movement.

```bash
git clone https://github.com/Jahiel/WaterReminder.git
cd WaterReminder
npm ci
npm start
```

Then, in a second terminal:

```bash
npm run android
```

For iOS, install the pods first:

```bash
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

Release builds are signed with the public React Native debug key. Create your own keystore before you distribute the app.

## Scripts

| Command | Purpose |
|---|---|
| `npm start` | Start the Metro bundler |
| `npm run android` / `npm run ios` | Build and run the app |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check the types |
| `npm test` | Run the Jest tests |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for bug reports and project rules, and [SECURITY.md](SECURITY.md) to report a vulnerability.

## License

Released under the [MIT License](LICENSE).
