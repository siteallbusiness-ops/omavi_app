# Omavi — Enterprise React Native Architecture

Production-grade, feature-first Clean Architecture for React Native 0.82+ with New Architecture compatibility.

---

## Folder Tree

```
src/
├── app/                          # Application shell (composition root)
│   ├── App.tsx                   # Root component
│   ├── config/                   # Environment configuration
│   │   ├── env.ts
│   │   └── index.ts
│   ├── constants/                # Global constants (API paths, storage keys)
│   │   └── index.ts
│   ├── hooks/                    # App-level hooks
│   │   └── index.ts
│   ├── navigation/               # Root navigators & route guards
│   │   ├── RootNavigator.tsx     # Auth / Onboarding / App switch
│   │   ├── AppNavigator.tsx      # Bottom tabs
│   │   └── index.ts
│   ├── providers/                # Provider composition
│   │   ├── AppProviders.tsx
│   │   ├── ReduxProvider.tsx
│   │   ├── LocalizationProvider.tsx
│   │   └── index.ts
│   └── store/                    # Redux store configuration
│       ├── index.ts
│       ├── appSlice.ts
│       └── hooks.ts
│
├── modules/                      # Feature modules (self-contained)
│   ├── auth/
│   │   ├── hooks/
│   │   ├── navigation/
│   │   ├── screens/
│   │   ├── services/
│   │   ├── store/
│   │   └── index.ts              # Public module API
│   ├── home/
│   ├── profile/
│   ├── settings/
│   └── onboarding/
│
├── components/                   # Shared UI (domain-agnostic)
│   ├── ui/                       # Button, Input, Text, states
│   ├── forms/                    # React Hook Form wrappers
│   └── layouts/                  # ScreenLayout, KeyboardAwareLayout
│
├── services/                     # Cross-cutting infrastructure
│   ├── api/                      # Axios + RTK Query base
│   ├── storage/                  # MMKV wrapper
│   └── permissions/
│
├── theme/                        # Design tokens & ThemeProvider
├── localization/                 # i18next setup & locales
├── hooks/                        # Shared hooks
├── utils/                        # Formatters, Zod schemas
├── types/                        # Shared TypeScript types
└── assets/                       # Images, fonts, icons
```

---

## Path Aliases

| Alias | Path |
|-------|------|
| `@app/*` | `src/app/*` |
| `@modules/*` | `src/modules/*` |
| `@components/*` | `src/components/*` |
| `@services/*` | `src/services/*` |
| `@theme` | `src/theme` |
| `@localization` | `src/localization` |
| `@hooks/*` | `src/hooks/*` |
| `@utils/*` | `src/utils/*` |
| `@shared-types/*` | `src/types/*` |
| `@assets/*` | `src/assets/*` |

Configured in `tsconfig.json` and `babel.config.js` (`babel-plugin-module-resolver`).

> **Note:** Use `@shared-types` instead of `@types` to avoid conflicts with DefinitelyTyped packages.

---

## Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Screens | `{Feature}Screen.tsx` | `LoginScreen.tsx` |
| Navigators | `{Feature}Navigator.tsx` | `AuthNavigator.tsx` |
| Hooks | `use{Feature}.ts` | `useAuth.ts` |
| API slices | `{feature}Api.ts` | `authApi.ts` |
| Redux slices | `{feature}Slice.ts` | `authSlice.ts` |
| Components | PascalCase | `Button.tsx` |
| Utils | camelCase | `formatDate.ts` |
| Types | `{name}.types.ts` or grouped | `navigation.ts` |
| Constants | SCREAMING_SNAKE_CASE | `STORAGE_KEYS` |
| Module index | Public exports only | `modules/auth/index.ts` |

---

## Module Structure (Feature-First)

Each module is **self-contained** and exposes only its public API via `index.ts`:

```
modules/auth/
├── screens/          # UI screens
├── navigation/       # Module navigator
├── hooks/            # Feature hooks (useAuth)
├── services/         # RTK Query endpoints (authApi)
├── store/            # Local Redux slice (authSlice)
└── index.ts          # Public exports — other modules import from here
```

**Rules:**
- Modules import from `@app`, `@components`, `@services`, `@theme` — never from sibling module internals
- Cross-module imports use the module barrel: `import { useAuth } from '@modules/auth'`
- No deep relative imports (`../../../`)

---

## Layer Responsibilities

### App Layer (`src/app/`)
Composition root. Wires providers, store, navigation, and global config. Contains **no business logic**.

### Modules Layer (`src/modules/`)
Feature domains. Each module owns screens, navigation, hooks, API endpoints, and local state.

### Components Layer (`src/components/`)
Reusable, domain-agnostic UI. No API calls, no Redux.

### Services Layer (`src/services/`)
Infrastructure: HTTP client, storage, permissions. Shared across modules.

---

## State Management

```
┌─────────────────────────────────────────┐
│              Redux Store                │
├─────────────┬─────────────┬─────────────┤
│  app slice  │ auth slice  │  RTK Query  │
│ (onboarding)│ (session)   │  (api cache)│
└─────────────┴─────────────┴─────────────┘
```

- **Redux Toolkit** for client state (auth session, app flags)
- **RTK Query** for server state (API cache, invalidation, loading/error)
- Typed hooks: `useAppDispatch`, `useAppSelector`

---

## API Architecture

```
Screen → useAuth() / useGetFeedQuery()
           ↓
       RTK Query (authApi, homeApi)
           ↓
       axiosBaseQuery()
           ↓
       axiosInstance (interceptors)
           ↓
       Backend API
```

**Token refresh:** Axios response interceptor queues failed 401 requests, refreshes token via `/auth/refresh`, retries queued requests.

**Error handling:** Normalized `ApiError` type. UI uses `ErrorState`, `LoadingState`, `EmptyState` components.

---

## Navigation Architecture

```
RootNavigator
├── Onboarding (first launch)
├── Auth (unauthenticated)
│   ├── Login
│   ├── Register
│   └── ForgotPassword
└── App (authenticated)
    ├── Home (tab)
    ├── Profile (tab)
    │   ├── ProfileScreen
    │   └── EditProfile
    └── Settings (tab)
```

Protected routes: `RootNavigator` reads `selectIsAuthenticated` and `selectIsOnboardingComplete` from Redux.

---

## Forms & Validation

- **React Hook Form** for form state
- **Zod** schemas in `@utils/validation`
- **@hookform/resolvers/zod** for integration
- **FormInput** component wraps `Controller` + `Input`

---

## Theme System

- Design tokens in `theme/tokens.ts`
- `ThemeProvider` with light/dark/system modes
- Persisted to MMKV (`STORAGE_KEYS.THEME_MODE`)
- Access via `useTheme()`, `useThemeColors()`

---

## Localization

- **i18next** + **react-i18next**
- Locales: `en`, `es` (extensible)
- Translation keys grouped by feature: `auth.login`, `home.title`
- Persisted locale in MMKV

---

## Performance Strategy

| Technique | Where |
|-----------|-------|
| `React.memo` | All UI components, list items, screens |
| `useCallback` / `useMemo` | Event handlers, derived values, list renderItem |
| FlashList | Home feed (v2 — auto-sizing, no estimatedItemSize) |
| RTK Query cache | API responses with tag invalidation |
| MMKV | Sync storage for tokens, theme, locale |
| Lazy loading | Use `React.lazy` + `Suspense` for heavy screens/modals |
| Code splitting | Metro handles bundle splitting; lazy-load feature navigators if needed |

### FlashList Best Practices
- Memoize `renderItem` with `useCallback`
- Memoize list item components with `React.memo`
- Stable `keyExtractor`
- Use `ListEmptyComponent` for empty states

### Re-render Prevention
- Select specific Redux state slices (not entire store)
- RTK Query `skip` option when data not needed
- Avoid inline object/array props in lists

---

## Adding a New Feature Module

1. Create folder: `src/modules/{feature}/`
2. Add screens, navigation, services, hooks
3. Inject RTK Query endpoints into `baseApi`
4. Export public API from `index.ts`
5. Register navigator in `AppNavigator` or create nested stack
6. Add types to `@shared-types/navigation`
7. Add locale strings to `localization/locales/`

---

## Environment Configuration

Edit `src/app/config/env.ts` for per-environment values:

```typescript
API_BASE_URL, API_TIMEOUT, ENABLE_LOGGING
```

Currently resolves to `development` when `__DEV__`, else `production`.

---

## Getting Started

```bash
# Install dependencies
npm install

# iOS pods
cd ios && pod install && cd ..

# Run
npm run ios
npm run android
```

Entry point: `index.js` → `src/app/App.tsx`

Provider order: GestureHandler → SafeArea → Redux → i18n → Theme → Navigation

---

## Tech Stack

| Package | Purpose |
|---------|---------|
| React Native 0.82+ | Core framework (New Architecture) |
| TypeScript | Strict typing |
| React Navigation 7 | Navigation |
| Redux Toolkit + RTK Query | State & API cache |
| Axios | HTTP client |
| React Hook Form + Zod | Forms & validation |
| MMKV | High-performance storage |
| Reanimated 3 | Animations |
| Gesture Handler | Touch handling |
| Safe Area Context | Safe area insets |
| FlashList 2 | High-performance lists |
| i18next | Localization |

---

## SOLID Mapping

| Principle | Implementation |
|-----------|----------------|
| **S** Single Responsibility | Each module/service/component has one job |
| **O** Open/Closed | Extend via new modules; inject RTK endpoints |
| **L** Liskov Substitution | Shared UI components are interchangeable |
| **I** Interface Segregation | Module barrels export only what's needed |
| **D** Dependency Inversion | Screens depend on hooks, not Axios directly |

---

## Next Steps for the Team

1. Connect real API endpoints (update `API_BASE_URL` in env config)
2. Add app icons and custom fonts to `src/assets/`
3. Implement pagination in Home feed (`useLazyGetFeedQuery`)
4. Add deep linking config in `app/navigation/linking.ts`
5. Configure CI/CD and code signing
6. Add error boundary wrapper in `AppProviders`
