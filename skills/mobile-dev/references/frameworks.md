# Framework Guides

## React Native / Expo
- **Start:** `npx create-expo-app@latest` (TypeScript template).
- **Navigation:** Expo Router (file-based) or React Navigation.
- **State:** TanStack Query for server data; Zustand for client state.
- **Styling:** `StyleSheet` with a tokens file, or NativeWind (Tailwind for RN). Share tokens with the web project where possible.
- **Lists:** `FlashList` for long lists; give items stable keys.
- **Storage:** `expo-secure-store` for secrets/tokens; MMKV or AsyncStorage for non-sensitive cache.
- **Builds:** EAS Build + EAS Update for over-the-air JS updates.
- **Gotchas:** wrap screens in `SafeAreaView` (from `react-native-safe-area-context`); use `KeyboardAvoidingView` on forms; test on a real Android device for performance.

## Flutter
- **Start:** `flutter create --org com.example my_app`.
- **Architecture:** feature-first folders (`lib/features/<feature>/{data,domain,presentation}`).
- **State:** Riverpod or Bloc; keep widgets dumb.
- **Navigation:** `go_router`.
- **Theming:** `ThemeData` with `ColorScheme.fromSeed` + `useMaterial3: true`; define light and dark themes and use `Theme.of(context)` everywhere (no hardcoded colors).
- **Performance:** `const` constructors, `ListView.builder`, avoid rebuilding large subtrees, and profile with DevTools.
- **Storage:** `flutter_secure_storage` for secrets.
- **Lints:** `flutter_lints` / `very_good_analysis`.

## SwiftUI (iOS)
- **Architecture:** MVVM with `@Observable` (iOS 17+) view models; small views composed together.
- **Navigation:** `NavigationStack` with typed paths; sheets for modal tasks.
- **Data:** `async/await` + `URLSession`; SwiftData or Core Data for persistence.
- **Theming:** semantic colors in the Asset Catalog with light/dark variants; Dynamic Type with `.font(.body)` styles.
- **Accessibility:** `.accessibilityLabel`, `.accessibilityHint`; test with VoiceOver and the Accessibility Inspector.
- **Storage:** Keychain for tokens.
- **Previews:** add `#Preview` for every view in light, dark, and large text.

## Kotlin / Jetpack Compose (Android)
- **Architecture:** MVVM + unidirectional data flow; `ViewModel` exposes `StateFlow<UiState>`.
- **DI:** Hilt. **Navigation:** Navigation Compose with type-safe routes.
- **Data:** Retrofit/Ktor + Room; Kotlin coroutines and Flow.
- **Theming:** Material 3 `MaterialTheme` with dynamic color (Android 12+) and dark theme.
- **Performance:** `LazyColumn` with `key`, stable/immutable state classes, avoid heavy work in composition; use Baseline Profiles.
- **Storage:** EncryptedSharedPreferences / DataStore + Keystore for secrets.
- **Previews:** `@Preview` with `uiMode = UI_MODE_NIGHT_YES` and font scale variants.
