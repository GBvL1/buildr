# Platforms

Detect the platform from project files (not from the request alone), and state it in the mode line: "Buildr mode: build, platform: SwiftUI iOS". If several match (e.g. Tauri = Rust + web), the UI layer decides. Cells marked "check docs" are uncertain: verify against current docs before relying on them.

| Platform | Detect (files/deps) | Design guideline | Components from | Run | See it (verify) |
|---|---|---|---|---|---|
| Web React/Next | `package.json` with `react`/`next` | Web: taste skill + web-design-guidelines | Project's own, 21st MCP, shadcn | `npm run dev` (project script) | Browser pane screenshots at desktop + mobile width |
| Web Vue/Nuxt, Svelte/SvelteKit, Astro | `vue`/`nuxt`, `svelte`/`@sveltejs/kit`, `astro` in deps | Same as web | Project's own, 21st (adapt React output; check docs), shadcn only if a port is installed (shadcn-vue/svelte) | dev script | Browser pane screenshots |
| Plain HTML/CSS | `*.html`, no `package.json` | Same as web | Project's own, write it | Open file / `python3 -m http.server` | Browser pane screenshots |
| iOS/macOS SwiftUI/UIKit | `*.xcodeproj`, `Package.swift`, `*.swift` | Apple HIG | SwiftUI built-ins, SF Symbols | `xcodebuild` / iOS Simulator `build` tool | iOS: `mcp__Claude_Code_iOS_Simulator__control` screenshots. macOS app: computer-use screenshot |
| Android Jetpack Compose | `build.gradle(.kts)` with `compose` | Material 3 | Material components (`androidx.compose.material3`) | `./gradlew installDebug` on emulator | `adb exec-out screencap -p > shot.png` |
| Flutter | `pubspec.yaml` | Material 3 (Android/web), Cupertino (iOS) | Material/Cupertino widgets, packages already in `pubspec.yaml` | `flutter run` (check docs for device flags) | Simulator control (iOS) or `adb` screencap (Android); `flutter screenshot` (check docs) |
| React Native/Expo | `app.json`/`app.config.*`, `expo` or `react-native` dep | HIG on iOS, Material 3 on Android | Project's own, RN core components, libs in deps | `npx expo start` / `npx react-native run-ios\|run-android` (check docs) | iOS simulator control / `adb` screencap |
| Tauri / Electron | `src-tauri/`, `tauri.conf.json` / `electron` dep | Web front-end rules + OS conventions (title bar, menus, shortcuts) | Web sources apply (21st, shadcn, project) | `npm run tauri dev` / `npm start` (project script) | Browser pane on the dev server URL, or computer-use screenshot of the window |
| C# WPF / WinUI 3 / MAUI / Avalonia | `*.csproj` with `UseWPF`, `Microsoft.WindowsAppSDK`, `Maui`, `Avalonia` | Fluent 2 (Avalonia: Fluent theme) | Built-in controls, CommunityToolkit, FluentAvalonia (Avalonia) | `dotnet run` (WinUI/MAUI: check docs) | Computer-use screenshot |
| Rust egui / iced / Slint / GTK-rs | `Cargo.toml` deps `eframe`/`egui`, `iced`, `slint`, `gtk4` | GNOME HIG for GTK/libadwaita, otherwise platform conventions | The crate's widgets | `cargo run` | Computer-use screenshot |
| Qt | `CMakeLists.txt` with Qt6, `*.qml`, `PySide6` dep | Platform conventions of the target OS; Qt Quick Controls styles (check docs) | Qt Quick Controls / Widgets | `cmake --build` + run, or `python main.py` (PySide6) | Computer-use screenshot |
| TUI ratatui / Bubble Tea / Textual / Ink | `ratatui` in Cargo, `bubbletea` in go.mod, `textual`, `ink` | Terminal conventions: keyboard first, 80 cols, color fallbacks | Crate/library widgets | Run in terminal | Capture output (pty / `script`, or Textual screenshot) at 80x24 and 120x40 |
| Game/canvas (Unity, Godot, Bevy) | `ProjectSettings/`, `project.godot`, `bevy` dep | UI only; follow the game's own style | Engine UI system (UI Toolkit/uGUI, Control nodes, bevy_ui) | Engine editor/CLI (check docs) | Screenshot of game window |

## Web-only skills on other platforms

Web-only: `mcp__21st__*`, animate, choreograph, gestures, find-animation-opportunities, animation-performance, fix-layout-shift (React Native/Expo: animate-expo instead), vercel:shadcn, design-taste-frontend, high-end-visual-design, minimalist-ui, industrial-brutalist-ui, gpt-taste, imagegen-frontend-web, image-to-code, vercel:react-best-practices, vercel:nextjs, web-design-guidelines.

On native platforms:
- Skip them as code sources. Never paste web code into a native app.
- You may read a taste skill for direction only (spacing, hierarchy, restraint) and translate it into the platform's components.
- Platform-agnostic skills still apply: ui-ux-pro-max, impeccable, emil-design-eng, design-motion-principles, apple-design, remove-animations, break-ui, design:accessibility-review, design:ux-copy, ponytail:ponytail-review, dataviz, brandkit, design-system, imagegen-frontend-mobile.
- Tauri/Electron: the web front end is web, so web skills apply there.

### Component sourcing order (native)
1. Project's own components
2. Platform built-ins
3. A well-known library already in the dependencies
4. Write it

## Can't run it?

Say so in one line, then fall back to critiquing the code against the platform guideline.
