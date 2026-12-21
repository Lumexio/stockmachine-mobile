# StockMachine mobile — audit findings

Audited 2026-11-16 on branch `master` (HEAD `65f1b9f`). Read-only audit:
nothing was run against production. Sibling files exist in
`stockmachine-backend`, `stockmachine-web` and `stockmachine-desktop`.

Every finding was confirmed by reading the cited code unless marked
`unverified`. None was exercised on a device.

Background that explains several findings: the backend validates bodies with
`forbidNonWhitelisted`, so **one unknown field makes the whole request fail
with 400**, and it wraps every response as `{ data: ... }`.

## Baseline

| Check | Command | Result |
| --- | --- | --- |
| Tests | `npx jest --watchAll=false --passWithNoTests` | 2 suites pass (22 tests); **1 suite fails to run** (`ProductFormScreen.test.tsx`, syntax error in the screen) |
| Type check | `npx tsc --noEmit` | **6 errors** in 2 files (see F-001) |
| Lint | none configured | not available |
| Build | Gradle / Expo | not run (native build) |

## Summary

| ID | Severity | Title | File | Fix risk | Status |
| --- | --- | --- | --- | --- | --- |
| F-001 | critical | `master` does not compile: merge conflict markers and broken JSX | `src/i18n/locales/en.ts:310`, `src/features/products/screens/ProductFormScreen.tsx:470` | needs-decision | fixed |
| F-002 | critical | Product and category creates and edits are rejected and silently dropped | `src/store/sync-store.ts:134`, `:144`, `:166` | safe | fixed (code or test cites it) |
| F-003 | high | Sync throws away queued work on any server error, including 502 during a deploy | `src/store/sync-store.ts:159-167` | safe | fixed (code or test cites it) |
| F-004 | high | Logout keeps the sync queue and cached inventory for the next account | `src/store/auth-store.ts:190-207` | needs-decision | fixed (code or test cites it) |
| F-005 | medium | Movements on an item created offline are sent with the local id and lost | `src/store/sync-store.ts:106`, `:112` | safe | fixed (code or test cites it) |
| F-006 | medium | "Global (All Locations)" makes every request fail | `src/api/axios-client.ts:29` | safe | fixed (code or test cites it) |
| F-007 | medium | When the session expires the app stays "logged in" with every request failing | `src/api/axios-client.ts:36-48`, `:71-74` | needs-decision | fixed (code or test cites it) |
| F-008 | medium | Queued stock movements replay against whichever location is current | `src/features/products/store/products-store.ts:223` | safe | fixed (code or test cites it) |
| F-009 | medium | Joining an organisation leaves the user without locations | `src/store/auth-store.ts:123-148` | safe | fixed (code or test cites it) |
| F-010 | low | Minimum stock 0 is saved as 10; decimal quantities are truncated | `src/features/products/screens/ProductFormScreen.tsx:163`, `:166` | safe | fixed (code or test cites it) |

Counts: 2 critical, 2 high, 5 medium, 1 low. 7 are `safe`, 3 need a decision.

---

## F-001 `master` does not compile: merge conflict markers and broken JSX

- **Severity**: critical
- **Location**: `src/i18n/locales/en.ts:310-315` (`<<<<<<< HEAD` ...
  `>>>>>>> 8166c76`); `src/features/products/screens/ProductFormScreen.tsx:470-474`,
  `:645`
- **Trigger**: `npx tsc --noEmit`, `npx jest`, or any build of the current
  `master`.
- **Impact**: a merge was committed with its conflict markers, and in the
  product form a `TouchableOpacity` opened at line 470 runs straight into
  unrelated code: a block of the barcode scanner overlay is missing. The app
  cannot be built from this commit, and the product form's test suite cannot
  run. The Android build published earlier is not affected until the next
  release.
- **Proposed fix**: in `en.ts`, keep the `DeepStringify` side (the other
  locales need string-typed values). In `ProductFormScreen.tsx`, restore the
  missing lines of the scanner overlay from commit `8166c76` or its parent.
- **Fix risk**: needs-decision (the lost JSX has to be recovered from history,
  not guessed)
- **Test**: `npx tsc --noEmit` reports 0 errors and
  `ProductFormScreen.test.tsx` runs.

## F-002 Product and category creates and edits are rejected and silently dropped

- **Severity**: critical
- **Location**: `src/store/sync-store.ts:134-135` (create strips only `id`
  and `_unsynced`), `:144-145` (update sends the whole row), `:166` (dequeue);
  payloads built in `src/features/products/store/products-store.ts:71-90`,
  `:157` and `src/features/categories/store/categories-store.ts:70-78`;
  `src/features/products/screens/ProductFormScreen.tsx:161` (`barcode`)
- **Trigger**: Products, +, fill in the form, Save, online or offline. Or
  edit any product or category.
- **Impact**: the queued body carries `org_id`, `location_id`, `created_at`,
  `updated_at` and `barcode`; updates carry the full server row. The backend
  answers 400, the sync treats that as a validation error and removes the
  operation without a message, then `fetchAll` replaces the list. The new
  product or edit disappears. A genuine "Product limit reached" is discarded
  the same way, so a free user at the limit is told nothing. The existing
  unit test passes only because its mock server accepts unknown fields.
- **Proposed fix**: enqueue the user's `dto` instead of the optimistic row
  (or pick the DTO fields in `runSync`), leave out `barcode` until the
  backend stores it, and on a 4xx keep `{operation, message}` in a `failed`
  list that the UI shows.
- **Fix risk**: safe
- **Test**: make the msw handler return 400 for unknown keys, call
  `useProductsStore.getState().create(...)`, await `runSync`, assert the
  server received the product.

## F-003 Sync throws away queued work on any server error, including 502 during a deploy

- **Severity**: high
- **Location**: `src/store/sync-store.ts:159-167`
- **Trigger**: record ten withdrawals offline, reconnect while the backend is
  restarting (the deploy stops the container and nginx answers 502), or while
  the rate limit returns 429.
- **Impact**: every non-OK response has `err.response`, so all ten are
  removed from the queue as "validation errors". The quantities the worker
  saw revert with no notice.
- **Proposed fix**: remove an operation only for 4xx other than 408 and 429;
  otherwise `break` and keep it, as is done for network errors.
- **Fix risk**: safe
- **Test**: msw returns 502 for `POST /products/1/withdrawal`; after
  `runSync` the operation is still queued.

## F-004 Logout keeps the sync queue and cached inventory for the next account

- **Severity**: high
- **Location**: `src/store/auth-store.ts:190-207`; persisted stores in
  `src/store/sync-store.ts:174-180`,
  `src/features/products/store/products-store.ts:270-275`, and the
  categories, racks, shelves, suppliers and dashboard stores
- **Trigger**: user A records movements offline and logs out. User B from
  another organisation logs in on the same phone.
- **Impact**: B sees A's product list, prices and dashboard totals until a
  fetch succeeds (indefinitely for a new account with no location). A's
  queued operations are replayed with B's token and then discarded.
- **Proposed fix**: in `logout`, reset the sync store (`queue`, `idMap`) and
  every persisted feature store.
- **Fix risk**: needs-decision (whether to warn or block logout when unsynced
  work exists)
- **Test**: seed the queue and products, call `logout()`, assert both are
  empty.

## F-005 Movements on an item created offline are sent with the local id and lost

- **Severity**: medium (hidden today by F-002)
- **Location**: `src/store/sync-store.ts:106`, `:112-115`
- **Trigger**: offline, create a product, then record an entry on it;
  reconnect.
- **Impact**: `idMap` is captured once at the start of the run, so the entry
  is posted to `/products/<local id>/entry`, gets 404, and is dropped.
- **Proposed fix**: read `get().idMap` inside `resolveId`.
- **Fix risk**: safe
- **Test**: queue a create (local id L) and an entry on L; msw returns id 900
  for the create; assert the entry goes to `/products/900/entry`.

## F-006 "Global (All Locations)" makes every request fail

- **Severity**: medium
- **Location**: `src/api/axios-client.ts:29`;
  `src/features/products/screens/ProductListScreen.tsx:45-47`
- **Trigger**: choose "Global (All Locations)" in the location picker.
- **Impact**: `if (locationId)` treats 0 as "none", so the header is not sent
  and the backend answers 400. The previous location's products stay on
  screen under the "Global" label, and the store's `error` is never shown.
- **Proposed fix**: `if (locationId != null)`, and render `error` in the
  list screen. (The backend's own handling of 0 is also wrong for single
  products: backend F-015.)
- **Fix risk**: safe
- **Test**: set `currentLocationId` to 0, call `apiClient.get('/products')`,
  assert the header is `"0"`.

## F-007 When the session expires the app stays "logged in" with every request failing

- **Severity**: medium
- **Location**: `src/api/axios-client.ts:36-48`, `:71-74`
- **Trigger**: the refresh token expires (30 days) and the user opens any
  screen.
- **Impact**: the tokens are deleted but `isAuthenticated` stays true, so
  nothing navigates to Login. Requests parked while the refresh ran never
  settle. Every later request fails with "No refresh token", which the sync
  reads as "offline". Only a manual logout or restart recovers.
- **Proposed fix**: in the `catch`, set
  `useAuthStore.setState({ isAuthenticated: false, user: null })` and reject
  the parked requests.
- **Fix risk**: needs-decision (changes when the user is sent to Login, and
  what happens to unsynced work at that moment)
- **Test**: msw returns 401 for `/products` and for `/auth/refresh`; two
  parallel requests both reject and `isAuthenticated` is false.

## F-008 Queued stock movements replay against whichever location is current

- **Severity**: medium
- **Location**: `src/features/products/store/products-store.ts:223-227`;
  `src/api/axios-client.ts:24-29`
- **Trigger**: offline in location 1, withdraw 3; switch to location 2;
  reconnect.
- **Impact**: the queued operation holds no location, is sent with location
  2, gets 404 and is dropped.
- **Proposed fix**: store the location id in each queued operation and send
  it as the header on replay.
- **Fix risk**: safe
- **Test**: enqueue with location 1, switch to 2, run the sync, assert the
  header is `1`.

## F-009 Joining an organisation leaves the user without locations

- **Severity**: medium
- **Location**: `src/store/auth-store.ts:123-148`, `:166`
- **Trigger**: log in with a pending invitation code.
- **Impact**: the access token still carries the old `org_id`, so loading the
  new organisation's locations gets 403 and inventory calls fail until the
  user logs in again.
- **Proposed fix**: after a successful accept, call `/auth/refresh`, store
  the new access token, then fetch the user and locations.
- **Fix risk**: safe
- **Test**: mock accept 200 and assert `/auth/refresh` is called before
  `/organizations/.../locations`.

## F-010 Minimum stock 0 is saved as 10; decimal quantities are truncated

- **Severity**: low
- **Location**: `src/features/products/screens/ProductFormScreen.tsx:163`, `:166`
- **Trigger**: enter minimum stock `0`, or quantity `2.5`.
- **Impact**: `parseInt(minStock, 10) || 10` turns 0 into 10, so the product
  is flagged low on stock for no reason. `parseInt(quantity)` drops decimals
  that the backend accepts.
- **Proposed fix**: `Number.isNaN(n) ? 10 : n` for minimum stock; decide
  whether quantities are whole numbers and parse to match.
- **Fix risk**: safe
- **Test**: save with minimum stock "0" and assert the DTO holds 0.

---

## Not investigated further

- The upgrade handler `handleUpgrade` (`src/features/settings/screens/ProfileScreen.tsx:147`) is not attached to any button, so there is no way to pay on mobile. If it is wired up it fails: it reads `res.data.paymentIntent` where the value is at `res.data.data`, after the server has already created a Stripe customer and an incomplete subscription.
- Suppliers, shelves and racks stores probably share the payload problem in F-002; only products and categories were read in full.
- Queued operations are not visible to the user, and failures are never surfaced (partly covered by F-002).
- Not checked: how Hermes parses the server's zone-less timestamps, small screens, missing keys per locale.


---

# Re-audit 2026-12-20

Branch `audit/2026-12-20`. Read-only. The status column above was re-checked;
"cites it" means a fix or test in the code names the finding, not that it was
re-exercised. No P0 was found in this client; the backend P0 fixes need no
client change (an ended session already gets a 401 on refresh, which logs out).

| ID | P | Title | Location | Status |
| --- | --- | --- | --- | --- |
| R-001 | P2 | `auth-store` and `auth-api` fall back to `http://localhost:3000` while `axios-client` falls back to production; the iOS workflow sets no `EXPO_PUBLIC_API_URL`, so an iOS build signs in against localhost | `src/store/auth-store.ts:8`, `src/features/auth/api/auth-api.ts:2`, `.github/workflows/release-ios.yml` | open |
| R-002 | P2 | `REQUEST_INSTALL_PACKAGES` is declared for the GitHub APK updater; Google Play rejects apps that use it this way | `app.json`, `src/utils/github-updater.ts:29` | open (matters only for a Play release) |
