Title: chore(ci+tests): add Vitest config, frontend tests, and expand CI matrix

Summary
- Add Vitest configuration and basic frontend tests
- Run frontend tests with coverage in CI and upload coverage artifacts
- Add backend integration job matrix and make DB integration failures fail the job
- Add Codecov step and PR template

Why
- Improve test coverage and CI reliability
- Ensure frontend tests run in CI and surface regressions earlier
- Capture DB integration failures in CI and upload logs for debugging

Changes
- `frontend/vitest.config.js` — Vitest configuration
- `frontend/src/setupTests.js` — test setup
- `frontend/src/__tests__/ProcessForm.test.jsx` — basic UI test
- `.github/workflows/ci.yml` — run frontend tests with coverage, add Python matrix, fail on DB tests, upload artifacts, upload to Codecov
- `backend/tests/test_db_integration.py` — in-memory DB integration test (skips when SQLAlchemy import fails)
- `.github/PULL_REQUEST_TEMPLATE.md` — PR template

Testing
- Locally run `npm ci` then `npm run test:ci` in `frontend` to run frontend tests
- Run `python -m pytest -q` in `backend` for backend tests

Checklist
- [ ] CI passes
- [ ] Review tests added
- [ ] Merge after approvals

Notes
- Set `CODECOV_TOKEN` secret in repository if you want Codecov uploads to work.

Create PR link:
https://github.com/Pravallikaprathipati/Ai_Future_Designer/pull/new/chore/tests-ci-vitest
