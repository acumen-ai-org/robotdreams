# Security — design notes

## Tokens

- `TokenSource` is only "fetch a token"; proof of possession (signing the server nonce) belongs to the implementation, so tests can use a deterministic fake.
- `Claims.WorkerID` duplicates `RegisteredClaims.Subject` as an explicit alias, so consumers need not know the JWT subject convention.
- `Claims.DelegatedBy` names the parent that minted a child token; a child has no keypair and no org-chart entry, only scopes bounded by its parent's.
- `Claims.HasScope` matches literally; wildcard scopes (`storage:read:path/*`) are interpreted server-side until a client needs more.
- `Token` carries `ExpiresAt` and `IssuedAt` beside `Raw`, so the client manages lifecycle without re-parsing the JWT.

## Worker client

- `WorkerClient.Token` returns an `atomic.Pointer` snapshot, so a reader never sees a half-installed token during refresh.
- `WorkerClient.Start` is idempotent; a failed initial fetch resets `started` so the caller can retry.
- `refreshLoop` waits `MinRefreshInterval` after a failed refresh and retries indefinitely rather than giving up or spinning; `onRefreshError` is the test/observability hook.
- `nextRefreshDelay` measures `RefreshFraction` from `Token.IssuedAt`, not install time, so a slow fetch does not shorten the margin.
- `Clock` exists so TTL and expiry logic is testable with a fake clock; `RealClock` is the nil default in `NewWorkerClient`.
- The concurrent-reader test paces readers (`readerPauseSoRefreshGoroutineGetsCPU`) because a busy spin starves the refresh goroutine on small CI runners.

## Identity key file

- `LoadKeyPair` refuses a key file readable by group or other on Unix. On Windows it skips the check: Go reports `0666` for every writable file there, so the mode says nothing about who can read it. The key relies on the default ACL of the user profile (`%USERPROFILE%\.dream`), which grants access only to the user, SYSTEM and Administrators.

## CI security gates

`.github/workflows/security.yml` fails a pull request, a push to `main` and a weekly run on fixable HIGH/CRITICAL vulnerabilities. The weekly run catches advisories published after the code merged. The gates sit beside `govulncheck` and golangci-lint (gosec) in `ci.yml` and do not repeat them.

| Gate | What it fails on | Why this shape |
| --- | --- | --- |
| Image scan | Trivy `--scanners vuln --severity HIGH,CRITICAL --ignore-unfixed` on the image built from `Dockerfile` | The same gate a downstream deployment applies before it admits the image, so a failure shows up here first. `--ignore-unfixed`: a finding with no fixed version gives the PR nothing to act on. Trivy runs from the `aquasec/trivy` image pinned by digest, not through `trivy-action`, so CI runs the exact command used locally. |
| npm audit | `npm audit --audit-level=high` in `internal/dashboard/ui`, dev dependencies included | Dev dependencies (Vite, eslint, their tooling) execute in CI, in the image's `ui` build stage and on contributors' machines, Windows included. Only the bundle ships, but the build tools run with repository and runner access. `npm audit` reads `package-lock.json`, so the job needs no `npm ci`. |
| Dependency review | `actions/dependency-review-action`, `fail-on-severity: high`, scopes `runtime, development` | Stops a PR that adds a vulnerable dependency in any ecosystem the dependency graph knows (Go modules, npm, Actions). Runs on pull requests only: it compares the base and head of a PR. |

A Trivy config (misconfiguration) scan was left out. In this repository it finds only the `Dockerfile`, which passes every HIGH/CRITICAL check. Trivy does not scan workflows, and Scorecard already audits them.
