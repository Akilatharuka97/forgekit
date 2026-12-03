---
name: mobile-dev
description: Build and review mobile apps with React Native / Expo, Flutter, SwiftUI (iOS), or Kotlin / Jetpack Compose (Android). Use for screens, navigation, state management, offline data, platform conventions, mobile UI/UX, performance, accessibility, and app store readiness.
---

# Mobile Development

Build mobile apps that **feel native, perform smoothly, and respect each platform's conventions**. Pair with `ui-ux-design` for visual direction and `backend-api` for the server side.

## Modes

| Mode | Trigger | What to do |
|------|---------|-----------|
| **Build** | "create a screen / feature / app" | Detect the framework, then follow the *Build workflow* |
| **Review** | "review / why is it laggy / is this ready to ship" | Run the *Checklist*, return fixes ranked P0/P1/P2 with code |
| **Scaffold** | "start a new app / screen" | Use the framework section in `references/frameworks.md` |
| **Teach** | Always on, kept short | One-line **Why:** for platform-specific decisions |

## Build workflow

1. **Detect the stack.** Expo/React Native (`app.json`, `expo`), Flutter (`pubspec.yaml`), SwiftUI (`.xcodeproj`, `*.swift`), Android (`build.gradle.kts`, Compose). Follow existing architecture.
2. **Plan navigation and state.** Define screens, the navigation structure (tabs/stack/modal), and where state lives.
3. **Design for the device.** Safe areas, notches, dynamic type/font scaling, light + dark themes, one-handed reach for primary actions.
4. **Build screens with all states.** Loading, empty, error, offline, and success. Use pull-to-refresh and optimistic updates where it fits.
5. **Handle the platform.** Permissions requested in context with a clear reason; back gesture/button behavior; keyboard avoidance on forms.
6. **Verify.** Run on a simulator/emulator at a small and a large screen, in dark mode, with large text enabled.

## Checklist

**UX & platform**
- [ ] Follows platform conventions (iOS Human Interface Guidelines / Material 3), or a deliberate consistent custom design
- [ ] Touch targets ≥ 44pt (iOS) / 48dp (Android)
- [ ] Safe areas respected; keyboard never covers inputs
- [ ] Light and dark mode; supports dynamic type / font scaling
- [ ] Haptics and motion are subtle and respect reduce-motion settings

**Performance**
- [ ] Virtualized lists (`FlashList`/`FlatList`, `ListView.builder`, `LazyColumn`, `List`/`LazyVStack`)
- [ ] Images sized and cached; no heavy work on the UI thread
- [ ] Avoid unnecessary re-renders/rebuilds (memoization, `const` widgets, stable state)
- [ ] Startup: lazy-load non-critical screens; small bundle

**Data & offline**
- [ ] Network errors and offline state handled gracefully; retries with backoff
- [ ] Cached data shown instantly, refreshed in background
- [ ] Sensitive data in secure storage (Keychain / Keystore / `expo-secure-store`), never plain AsyncStorage/SharedPreferences

**Accessibility**
- [ ] Labels on icons and images (`accessibilityLabel`, `Semantics`, `.accessibilityLabel`, `contentDescription`)
- [ ] Logical focus order for screen readers (VoiceOver / TalkBack)
- [ ] Contrast meets WCAG AA in both themes

**Release readiness**
- [ ] App icons, splash screen, and permission usage strings set
- [ ] No API keys or secrets in the app bundle (proxy via backend)
- [ ] Crash reporting and basic analytics configured (with user consent where required)
- [ ] Version and build numbers bumped

## References
- `references/frameworks.md`: architecture and idioms for React Native/Expo, Flutter, SwiftUI, and Jetpack Compose
