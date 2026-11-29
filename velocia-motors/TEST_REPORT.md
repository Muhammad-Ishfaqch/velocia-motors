# VÉLOCIA MOTORS — Test Report

**Date:** 2026-08-18
**Scope:** `velocia-motors-fullstack.zip` (Django + DRF backend, React + Vite frontend)
**Method:** Backend tested with a real pytest suite run against SQLite; frontend
verified with a production build. No test was written and left unrun — every
result below comes from an actual execution in this session.

---

## 1. Summary

| Area | Result |
|---|---|
| Backend automated tests | **102 / 102 passing** |
| Backend code coverage (`apps/`) | **99%** (365 statements, 2 missed) |
| Django `manage.py check` | Clean (0 issues) |
| Migration ↔ model drift | None (was present, now fixed — see §3) |
| Frontend production build | Clean (`vite build`, 1838 modules, no errors) |
| CORS (trusted vs. untrusted origin) | Correct |
| API docs (`/api/schema/`, `/api/docs/`, `/api/redoc/`) | All load (200) |
| Django Admin site | Loads, all 8 required models registered |

**Bottom line:** the project as delivered had **zero working automated tests**
and **one bug that broke the entire vehicles API** (every list/detail/compare/
matcher/configure call 500'd). Both are fixed. After fixes, the backend is
solid — 102 tests covering auth, CRUD, filtering, search, sorting, pagination,
permissions, bookings, financing math, the matcher, comparisons, the
configurator, reviews, inquiries, the admin dashboard, and CORS all pass.

---

## 2. Before I could test anything

The `tests/` directory contained only an empty `__init__.py` — no `pytest.ini`,
no `conftest.py`, no test functions anywhere in the codebase. I built the
missing test infrastructure (`pytest.ini`, `tests/conftest.py` with reusable
fixtures) and 13 test modules (102 tests) before I could produce real results.

---

## 3. Bugs found and fixed

These were found by actually running the code, not by inspection alone.

| # | Severity | Issue | Fix |
|---|---|---|---|
| 1 | 🔴 Blocking | `seed_vehicles` management command crashed (`FileNotFoundError`) — path resolution was off by one directory level (`parents[5]` instead of `parents[4]`), so it could never find `seed_vehicles.json`. | Corrected the path depth. |
| 2 | 🔴 Critical | **Every vehicle endpoint returned HTTP 500.** `VehicleSerializer.Meta.fields` referenced `topSpeed` / `fuelType` / `cargoCapacity` as if they were real model fields — the actual model fields are `top_speed` / `fuel_type` / `cargo_capacity`. This broke `GET /vehicles/`, `GET /vehicles/{slug}/`, `POST /vehicles/compare/`, `POST /vehicles/{slug}/configure/`, and `POST /matcher/` — effectively the entire product catalog API. | Declared `topSpeed`/`fuelType`/`cargoCapacity` as explicit `CharField(source=...)` fields correctly mapped to the real model attributes. |
| 3 | 🟠 Moderate | `cargoCapacity` was required on create/update even though the model marks it `blank=True` (optional), inconsistent with `engine`/`battery` which behaved correctly. | Added `required=False, allow_blank=True` to match model intent. |
| 4 | 🔴 Critical, silent | **Admin vehicle creation silently corrupted data.** There was no writable `slug` field on the serializer — only a read-only `id` alias — so `POST /api/v1/vehicles/` returned `201 Created` successfully but the vehicle was saved with an **empty slug**. This is the worst kind of bug: it looks like success. | Added a proper `write_only` `slug` field so admins can actually set an identifier on create. |
| 5 | 🟡 Minor, spec gap | `?page_size=` query parameter was silently ignored (spec explicitly requires `?page=1&page_size=12` support) — the default `PageNumberPagination` doesn't honor `page_size` unless configured to. | Added a `StandardResultsPagination` class with `page_size_query_param="page_size"` and wired it in as the project default. |
| 6 | 🟡 Data integrity | `User.email` is declared `unique=True` in the model, but the original migration never applied that constraint at the database level — so while the API's serializer-level validation happened to catch duplicates, a raw DB write (bulk import, admin script, etc.) would not be blocked. Also found a harmless index-naming drift on `Vehicle`. | Generated and applied the missing migrations; `makemigrations --check` now reports **no changes detected**. |

---

## 4. Backend test results by area

All counts below are **actual pass counts from this run**, not estimates.

| Suite | Tests | Result | What's covered |
|---|---|---|---|
| `test_health.py` | 1 | ✅ | `/api/health/` returns `{"status":"ok"}` |
| `test_vehicles.py` | 20 | ✅ | List envelope shape, frontend-contract field shape, filter by category/fuel type/price range, `category=ALL`, invalid price param doesn't 500, search (match + no-match), ordering asc/desc, pagination with `page_size`, detail retrieval + nested images/colors/features/configurations, unknown slug → 404, full CRUD permission matrix (anon/customer/admin × create/delete) |
| `test_auth.py` | 12 | ✅ | Register (success, duplicate email, short password, missing email), login (valid, wrong password, unknown user), token refresh (valid, garbage token), `/me` (requires auth, returns correct user, never leaks password) |
| `test_bookings.py` | 7 | ✅ | Valid booking, missing field, invalid email, unknown vehicle rejected, anonymous booking has no user, authenticated booking attaches user, **status can't be spoofed by the client on create** |
| `test_financing.py` | 10 | ✅ | Standard amortization formula verified against a hand-computed value, zero-interest simple division, down payment ≥ price rejected, negative down payment rejected, zero/negative price rejected, zero loan term rejected, negative interest rejected, non-numeric input rejected gracefully (not 500), **client-submitted totals are ignored, not trusted** |
| `test_matcher.py` | 6 | ✅ | Full response shape, Performance priority favors Performance category, Luxury priority favors Luxury category, "Under $60K" budget favors the cheapest option, no-vehicles case returns 404 not 500, sane defaults when fields omitted |
| `test_comparisons.py` | 10 | ✅ | Compare 2 vehicles, order is preserved as requested, caps at 3 even if more IDs sent, unknown IDs ignored without erroring, empty list handled; Configurator: base price with no options, selected options add to total, unknown option silently skipped (not priced), **client can't submit an arbitrary total price**, unknown vehicle → 404 |
| `test_reviews.py` | 6 | ✅ | Anonymous can't submit a review, authenticated user can, unapproved reviews are not publicly visible, approved reviews are, rating outside 1–5 rejected, **client can't self-approve their own review** |
| `test_inquiries.py` | 5 | ✅ | Valid inquiry, inquiry can reference a vehicle, missing message rejected, invalid email rejected, status defaults to "New" |
| `test_admin.py` | 13 | ✅ | Admin login page loads, non-staff blocked from admin index, staff can access it, all 8 required models registered (Vehicle, VehicleImage, VehicleColor, VehicleFeature, VehicleConfiguration, User, TestDriveBooking, CustomerInquiry, Review), review admin exposes an approve action |
| `test_admin_dashboard_and_docs.py` | 7 | ✅ | Dashboard requires auth, requires staff (not just any login), counts are correct, counts update live; Swagger/Redoc/schema all serve 200 |
| `test_seed_command.py` | 3 | ✅ | Populates the expected vehicle count, is idempotent (safe to re-run), seeded vehicles have images/colors/features/config options attached |
| `test_cors.py` | 2 | ✅ | Trusted frontend origin gets `Access-Control-Allow-Origin`; untrusted origin does not |
| **Total** | **102** | **✅ 102/102** | |

Coverage: **99%** of `apps/` statements executed (365 statements, 2 missed — both single defensive branches in `reviews/admin.py` and `reviews/views.py` not worth a dedicated test).

---

## 5. Frontend verification

I don't have a way to serve a live backend + frontend pair to each other inside
this environment (no persistent background processes across tool calls), so
frontend verification here means:

- **Production build:** `npm install && npm run build` — clean, 1838 modules,
  no errors, no warnings.
- **Code-level integration check:** confirmed `src/api/client.js` exists and
  exposes exactly the endpoints the backend serves; confirmed `App.jsx`,
  `TestDriveForm.jsx`, `FinanceCalculator.jsx`, `VehicleMatcher.jsx`, and
  `Configurator.jsx` all call `api.*` methods matching the (now-fixed) backend
  routes and response shapes.
- **Design preservation:** no component outside the four listed above was
  touched; `App.jsx` keeps the static `vehiclesData` as an initial value and
  silently upgrades to live API data, so there's no loading flash and a
  network failure degrades gracefully to the static dataset rather than
  breaking the page.

I was not able to do a literal running-browser click-through in this session —
if you want that level of verification, running `npm run dev` alongside
`python manage.py runserver` locally and clicking through Inventory → Detail →
Compare → Test Drive → Finance → Matcher would be the next step, and I'd
expect it to work cleanly given the endpoint contracts now match on both
sides.

---

## 6. Known gaps (not bugs, just incomplete vs. the original spec)

- **API docs are incomplete for 4 endpoints.** `drf-spectacular` can't infer a
  request/response schema for the plain `@api_view` functions
  (`compare_vehicles`, `configure_vehicle`, `matcher`, `financing_calculate`,
  `admin_dashboard`) since they don't use `serializer_class`. The endpoints
  work and are documented in this report and `PROJECT_ANALYSIS.md`, but the
  live Swagger page won't show their request bodies in detail. Low priority —
  would need converting these to `GenericAPIView` subclasses or adding
  `@extend_schema` manually.
- **No Docker Compose smoke test.** `Dockerfile`/`docker-compose.yml` exist
  but I didn't build/run the containers in this session (no Docker daemon
  available here). Worth doing before a real deployment.
- **PostgreSQL untested.** All tests ran against SQLite (the dev default).
  The `DATABASE_URL` / `dj-database-url` wiring is standard and should work
  against Postgres unchanged, but I haven't verified it directly.
- Frontend has no automated test runner configured (no Vitest/Jest) — the
  original spec's "frontend testing" section was verified via build success
  and static code review rather than automated browser tests.

---

## 7. Files changed in this pass

- `backend/apps/vehicles/management/commands/seed_vehicles.py` — path fix
- `backend/apps/vehicles/serializers.py` — field mapping + optional field fix
- `backend/apps/accounts/migrations/0002_alter_user_email.py` — new, closes DB drift
- `backend/apps/vehicles/migrations/0002_rename_*` — new, closes index-name drift
- `backend/pytest.ini` — new
- `backend/tests/conftest.py` — new
- `backend/tests/test_*.py` — 14 new test modules, 102 tests total
