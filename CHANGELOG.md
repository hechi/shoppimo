# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [8.1.1] - 2026-12-31

### Fixed
- **Typing several items in a row** — The add-item field no longer loses focus after adding an item, so you can type the next one right away


## [8.1.0] - 2026-11-22
### Added
- **Swipe right to check off** — Swiping an item to the right ticks it off (or un-ticks it), so you no longer have to hit the small checkbox in the store
- **Native share on phones** — The share button opens the phone's own share sheet (Messages, WhatsApp, ...) and falls back to copying the link
- **Install app option** — The settings menu offers "Install app" when the browser supports it, and shows the "Add to Home Screen" steps on iPhones
- **Animated adding and checking off** — New items fade in, and items glide away when ticked
- **Collapsible "Done" section** — Completed items are grouped under "Done (n)" so the active list stays short. A progress bar replaces the percentage text on small screens
### Changed
- **Better phone experience** — The add-item bar and page now respect notches and the home indicator, and fill the real visible screen height when the browser toolbar shows or hides. The checkbox has a larger 44px tap area, long item names wrap instead of being cut off, and the keyboard shows a "Done" key. The browser bar color follows light and dark mode, swiping an item no longer fights with scrolling, and animations are reduced when the device asks for it
- **Smoother settings menu and item removal** — On phones the settings open as a native bottom sheet that handles Esc, the back gesture and scrolling behind it on its own. On larger screens they open as a popover under the menu button. When you delete an item, the items below glide up into the gap instead of jumping

- **Title bar stays visible** — The title, share button and settings menu stay at the top while scrolling long lists. On phones the settings button moved into this bar and the share button shows only its icon
- **Clearer offline notice** — The offline notice is now amber and shows how many changes are waiting to sync
- **Less clutter when adding items** — The character counter only appears near the 500 character limit
- **Keyboard on Android** — The add-item bar now stays above the on-screen keyboard
- **Translated settings label** — The settings button label is now translated
## [8.0.1] - 2026-11-22
### Fixed
- **MCP connection with current clients** — AI clients that use the latest MCP protocol version (2025-11-25), such as current Kiro releases, could not connect because the server left the negotiated protocol version out of its handshake reply. The server now always sends it. As a side effect, creating a list through the API now also returns an empty `items` array

## [8.0.0] - 2026-11-22
> **Breaking change for MCP clients:** the `/mcp` endpoint now uses the Streamable HTTP transport. Clients that only support the old SSE transport must be updated. Clients set up as described in [MCP_INSTALL.md](MCP_INSTALL.md) (`--transport http`) keep working.

### Changed
- **Frontend dependency upgrades** — React 18 to 19, React Router 6 to 7, i18next 25 to 27 (react-i18next 16 to 18), Vite 5 to 8, Tailwind CSS 3 to 4, TypeScript 5.9 to 6.0, ESLint 8 to 10 (new flat config), Vitest 4 to 5, Cypress 15 to 16, jsdom 27 to 31 and Testing Library jest-dom 6 to 8. The look and behavior of the app stay the same. CI now uses Node.js 24, the version the Docker images already use
- **Database migrations with Flyway** — The database schema is now managed by versioned SQL migrations that run at startup, instead of being created implicitly by the ORM. Existing databases are upgraded automatically and keep their data. Future schema changes are explicit and reviewable
- **Logback 1.6.8 and Gradle 10 readiness** — The logging library was upgraded from 1.5.38 to 1.6.8, and the Gradle build script no longer uses syntax that Gradle 10 will remove. No change in behavior for users
- **Ktor 3.6.1** — The backend framework was upgraded from 3.5.1 to 3.6.1. No change in behavior for users
- **Kotlin 2.4.21 and backend dependencies** — The backend was upgraded from Kotlin 2.3.21 to 2.4.21, together with the MCP SDK (0.15.0 to 0.16.0), Micrometer (1.17.0 to 1.18.0) and the PostgreSQL driver (42.7.13 to 42.7.14). No change in behavior for users
- **Major backend dependency upgrades** — Exposed 0.60.0 to 1.6.1, HikariCP 5.1.0 to 7.1.0, Gradle 8.11.1 to 9.9.2, and the test tools Testcontainers 1.21.4 to 2.0.5, JUnit 5.14.4 to 6.1.3 and mockito-kotlin 5.4.0 to 6.4.0. No change in behavior for users
- **MCP transport** — The MCP endpoint at `/mcp` now uses the Streamable HTTP transport instead of the deprecated SSE transport. The URL stays the same. Clients that connect with `--transport http` (as in [MCP_INSTALL.md](MCP_INSTALL.md)) keep working. Clients that only support the old SSE transport must be updated
### Fixed
- **Cleanup of expired lists** — Expired lists that had push notification subscriptions could not be deleted, so the daily cleanup failed and those lists were never removed. Deleting a list (by cleanup or via MCP `delete_list`) now also removes its items and push subscriptions

## [7.3.0] - 2026-11-22
### Added
- **OpenAPI specification** — The backend now publishes a machine-readable API description at `/api/openapi.json` and an interactive Swagger UI at `/api/docs`. It covers every REST endpoint with parameters, request and response bodies, and error codes, and it documents the real-time WebSocket protocol, so API clients can be generated or tested without reading the source
## [7.2.0] - 2026-08-23

### Added
- **MCP install guide** — New [MCP_INSTALL.md](MCP_INSTALL.md) with one-command setup instructions for Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, Kiro, ChatGPT, and generic MCP clients
- **MCP prompts (meal planning)** — Two new MCP prompt templates: `weekly-groceries` populates a list with typical weekly staples scaled to household size, and `suggest-meals` proposes meals for the week and adds only the specific ingredients needed, excluding common pantry essentials (salt, pepper, oil, garlic, etc.) that most people already have at home
- **MCP batch add_items tool** — New `add_items` tool adds up to 50 items to a shopping list in a single call, enabling efficient bulk operations from AI-driven workflows like meal planning
- **MCP prompts capability** — The MCP server now advertises the `prompts` capability, allowing AI clients to discover and use the meal planning and grocery templates

## [7.1.0] - 2026-08-23

Re-tagged release of v7.0.0 with no additional changes.

## [7.0.0] - 2026-08-23

### Added
- **MCP server (Model Context Protocol)** — AI assistants can now interact with Shoppimo shopping lists via the standard MCP protocol. The server exposes tools and a resource template over SSE transport at `/mcp`. Built with the official `io.modelcontextprotocol:kotlin-sdk` v0.15.0
- **MCP tools** — `create_list`, `get_list`, `get_list_by_alias`, `set_alias`, `add_item`, `remove_item`, `check_item`, `uncheck_item`, `clear_completed`, `delete_list`
- **MCP resource template** — `shoppimo://lists/{listId}` for reading list data
- **Real-time sync for MCP mutations** — MCP tool operations (add, remove, check, uncheck, clear) broadcast WebSocket events so the web UI updates in real-time when an AI assistant modifies a list
- **Integration tests for MCP tools** — Full test coverage of all MCP tool repository logic using Testcontainers

### Changed
- **Backend stack upgrade** — Upgraded from Kotlin 1.9.25 / Ktor 2.3.13 / Exposed 0.44.1 / Gradle 8.7 to Kotlin 2.3.21 / Ktor 3.5.1 / Exposed 0.60.0 / Gradle 8.11.1 for MCP SDK compatibility

### Fixed
- **MCP DNS rebinding protection** — Disabled DNS rebinding check so AI clients can connect via LAN IP addresses (Shoppimo already uses CORS for access control)

## [6.4.0] - 2026-08-10

### Fixed
- **Mobile delete button visible behind list items** — The red swipe-to-delete panel was permanently visible behind each shopping list item on mobile because the foreground row used semi-transparent backgrounds. Made backgrounds opaque, constrained the delete panel to a fixed width, and ensured the foreground fully covers it until the user swipes left

## [6.3.2] - 2026-07-29

### Changed
- **UI design refresh** — Refreshed the entire interface with a cohesive design system: a refined indigo brand color, softer layered shadows, rounded card surfaces, an ambient brand-tinted background, gradient primary buttons with subtle hover lift, polished list rows and empty states, custom scrollbars, and consistent keyboard focus rings — all in both light and dark mode, with no change to functionality

## [6.3.1] - 2026-07-28

### Added
- **List alias** — Optional human-friendly alias (e.g. `groceries`) for shopping lists, usable in place of the UUID; aliases are unique among active lists, normalized to lowercase, and deleted automatically when the list expires. New endpoints: `GET /api/lists/by-alias/{alias}` to resolve an alias, `PUT /api/lists/{id}/alias` to set, update, or remove it. Small settings UI in the burger menu for managing the alias per list
- **AGENTS.md** — AI coding agent instructions covering project overview, tech stack, exact commands, coding conventions, development lifecycle, and boundaries

### Changed
- **Database schema initialization** — Switched from `SchemaUtils.create()` to `SchemaUtils.createMissingTablesAndColumns()` so new columns (like alias) are automatically added to existing tables on deployment without manual migration
- **Frontend dependencies** — Updated all frontend packages to their latest compatible (non-breaking) versions, including Cypress, Vitest, i18next, react-i18next, jsdom, PostCSS, autoprefixer, TailwindCSS, and vite-plugin-pwa
- **Frontend Docker base image** — Bumped the frontend dev and production Dockerfiles from `node:20-alpine` to `node:24-alpine` and switched `npm ci` to `npm install` so the lock file is reconciled on every build, preventing npm-version lockfile drift
- **Backend dependencies** — Updated backend libraries: Ktor 2.3.6 → 2.3.13, Kotlin 1.9.20 → 1.9.25, Logback 1.4.11 → 1.5.38, PostgreSQL driver 42.7.1 → 42.7.13, Micrometer 1.11.0 → 1.17.0 (now on the modern `io.micrometer.prometheusmetrics` Prometheus client), Testcontainers 1.21.3 → 1.21.4, JUnit Jupiter 5.10.1 → 5.14.4, and mockito-kotlin 5.2.1 → 5.4.0
- **Build toolchain (Gradle)** — Upgraded the Gradle wrapper from 7.6.4 to 8.7, clearing the "incompatible with Gradle 8.0" deprecation warnings, and added an explicit `junit-platform-launcher` so the newer JUnit 5.14 platform runs under Gradle
- **Metric names (breaking for dashboards/alerts)** — The two custom gauges were renamed to drop the misleading `_total` suffix: `shoppimo_websocket_connections_total` → `shoppimo_websocket_connections` and `shoppimo_shopping_lists_total` → `shoppimo_shopping_lists`. The bundled Grafana dashboard has been updated to match

### Fixed
- **Flaky backend tests** — Resolved intermittent `PSQLException: Connection refused` errors in CI by fixing Testcontainers lifecycle mismatch and disabling parallel test-class execution
- **Add-item timeout type** — Replaced the Node-specific `NodeJS.Timeout` type with the browser-safe `ReturnType<typeof setTimeout>` so the TypeScript build no longer depends on Node type definitions
- **Docker frontend build** — Regenerated `package-lock.json` with npm 10 so the `node:20-alpine` image's `npm ci` no longer fails with an out-of-sync error

## [6.3.0] - 2026-03-30

### Added
- **Swipe-to-delete** — List items can be swiped left on mobile to reveal a delete action; full swipe auto-deletes with a collapse animation; desktop retains hover-reveal delete with confirmation
- **Sticky bottom input** — Add Item form is fixed to the bottom of the screen on mobile for thumb-reachable access; desktop keeps it in the header
- **Bottom sheet settings** — Burger menu opens as a full-width bottom sheet on mobile, portaled to `document.body` to avoid z-index stacking issues; redesigned with section labels, title, and inline controls
- **Inline language switcher** — Replaced dropdown with a pill-style button group matching the theme toggle pattern
- **Tap delay elimination** — Added `touch-action: manipulation` globally to all interactive elements, removing the 300ms delay on mobile browsers
- **Smart autocomplete positioning** — Autocomplete dropdown flips above the input when there's insufficient space below (e.g., when the mobile keyboard is open)

### Fixed
- **Edit input overflow** — Fixed text input overflowing the screen on small devices in edit mode by adding `min-w-0` constraints

## [6.2.0] - 2026-03-26

### Added
- **Prometheus application metrics** — Replace JSON `/api/metrics` endpoint with Prometheus exposition format using Ktor MicrometerMetrics plugin; exposes `shoppimo_websocket_connections_total` (active WebSocket connections) and `shoppimo_shopping_lists_total` (total lists in database) alongside JVM and HTTP request metrics

## [6.1.0] - 2026-03-26

### Added
- **Detailed push notifications** — Replace generic "List updated" message with action-specific notifications: item added, checked, unchecked, edited, deleted, and completed items cleared
- **Auto-subscribe with opt-out** — Users are automatically subscribed to push notifications when opening a list; per-list opt-out toggle persisted in localStorage

### Fixed
- **Push notification delivery** — Fix Base64 encoding mismatch between frontend (`btoa()` standard Base64) and backend (`Base64.getUrlDecoder()` URL-safe Base64) that silently broke push delivery
- **CORS preflight failure** — Pass `deviceId` as query parameter instead of `X-Device-Id` custom header to avoid CORS preflight rejections in production

## [6.0.2] - 2026-03-26

### Fixed
- **CORS preflight failure** — Pass `deviceId` as query parameter instead of `X-Device-Id` custom header to avoid CORS preflight rejections in production

## [6.0.1] - 2026-03-26

### Fixed
- **CORS configuration** — Removed `allowCredentials = true` which is incompatible with `anyHost()`; the CORS spec forbids wildcard origin with credentials, causing Ktor to silently drop all CORS headers

## [6.0.0] - 2026-03-26

### Added
- **Dark Mode** — Light, dark, and system-preference theme toggle via `ThemeContext` and `ThemeToggle` component; applied across all pages and components
- **Smart Autocomplete** — `AutocompleteService` tracks item history cross-list; `AutocompleteDropdown` integrated into `AddItemForm` with keyboard navigation
- **Push Notifications** — Web Push opt-in via `PushNotificationContext` and `NotificationBell`; backend push subscription endpoints (`/api/push/subscribe`, `/api/push/unsubscribe`, `/api/push/vapid-key`) with VAPID signing; notifications triggered on list item changes
- **Push Subscription Storage** — New `PushSubscriptions` database table and repository in Kotlin backend
- **VAPID Key Support** — `PushNotificationService` with VAPID key configuration; VAPID env vars documented in `.env.example` and wired into Docker Compose files
- **Backend `.env` Auto-Loading** — `EnvLoader.kt` reads `.env` at startup for local development; gracefully falls back to OS env vars in production
- **PWA Service Worker** — Migrated VitePWA from `generateSW` to `injectManifest` for custom service worker with push event handling
- **E2E Tests** — Cypress tests for dark mode, autocomplete, and push notification UI flows

### Changed
- README updated with dark mode, autocomplete, and push notification features; env vars table and API endpoints table expanded

### Fixed
- Push notification infinite spinner — Added timeout guard on `navigator.serviceWorker.ready`; added VAPID fast-fail if keys are not configured
- WebPush API usage — Fixed VAPID key encoding and Web Push library reflection issues
- Removed redundant `eslint-disable` comments; replaced `any` types; extracted i18n strings; deduplicated CSS classes

## [5.0.0] - 2026-03-25

### Added
- **Public Open-Source Release**: Official GitHub public release of Shoppimo
- Real-time WebSocket synchronization for collaborative editing
- Progressive Web App (PWA) support with offline functionality
- Multi-language support (English and German) with i18n infrastructure
- Responsive design for mobile, tablet, and desktop
- Automatic list cleanup with configurable retention policies
- Docker-based deployment with monitoring stack
- Comprehensive API with CORS support
- Health check endpoints and monitoring integration with Prometheus
- Kotlin/Ktor backend with PostgreSQL database
- React 18 frontend with Vite bundler
- TypeScript throughout frontend and supporting tooling
- Cypress end-to-end testing
- Vitest unit testing framework
- GitHub Container Registry (GHCR) image distribution
- Automated CI/CD with GitHub Actions

### Tech Stack

**Frontend:**
- React 18 with Vite
- TypeScript
- TailwindCSS for styling
- PWA capabilities
- i18next for internationalization
- React Router for navigation
- Testing Library and Cypress for testing

**Backend:**
- Kotlin with Ktor web framework
- Exposed ORM for database access
- PostgreSQL for data persistence
- HikariCP connection pooling
- Logback for logging

**Infrastructure:**
- Docker & Docker Compose for containerization
- Prometheus for metrics collection
- Grafana for metrics visualization
- Alertmanager for alerting
- GitHub Container Registry for image distribution

### Repository
- GitHub Actions CI/CD pipelines for automated testing and releases
- Comprehensive documentation (deployment, security, production)
- MIT license (2026 Shoppimo Contributors)
- Professional open-source project structure

---

[Unreleased]: https://github.com/hechi/shoppimo/compare/v8.1.0...HEAD
[8.1.0]: https://github.com/hechi/shoppimo/compare/v8.0.1...v8.1.0
[8.0.1]: https://github.com/hechi/shoppimo/compare/v8.0.0...v8.0.1
[8.0.0]: https://github.com/hechi/shoppimo/compare/v7.3.0...v8.0.0
[7.3.0]: https://github.com/hechi/shoppimo/compare/v7.2.0...v7.3.0
[7.2.0]: https://github.com/hechi/shoppimo/compare/v7.1.0...v7.2.0
[7.1.0]: https://github.com/hechi/shoppimo/compare/v7.0.0...v7.1.0
[7.0.0]: https://github.com/hechi/shoppimo/compare/v6.4.0...v7.0.0
[6.4.0]: https://github.com/hechi/shoppimo/compare/v6.3.2...v6.4.0
[6.3.2]: https://github.com/hechi/shoppimo/compare/v6.3.1...v6.3.2
[6.3.1]: https://github.com/hechi/shoppimo/compare/v6.3.0...v6.3.1
[6.3.0]: https://github.com/hechi/shoppimo/compare/v6.2.0...v6.3.0
[6.2.0]: https://github.com/hechi/shoppimo/compare/v6.1.0...v6.2.0
[6.1.0]: https://github.com/hechi/shoppimo/compare/v6.0.2...v6.1.0
[6.0.2]: https://github.com/hechi/shoppimo/compare/v6.0.1...v6.0.2
[6.0.1]: https://github.com/hechi/shoppimo/compare/v6.0.0...v6.0.1
[6.0.0]: https://github.com/hechi/shoppimo/compare/v5.0.0...v6.0.0
[5.0.0]: https://github.com/hechi/shoppimo/releases/tag/v5.0.0
