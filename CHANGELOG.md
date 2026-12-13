# Changelog

Versioned sections are written by [release-please](https://github.com/googleapis/release-please)
from the Conventional Commits merged to `main`; the project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html) once it reaches
1.0. Pre-1.0, only the latest release is supported (see
[SECURITY.md](SECURITY.md)).

## [0.1.10](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.9...v0.1.10) (2026-12-13)


### Bug Fixes

* **mission-control:** keep theming inside an embedded host ([#90](https://github.com/acumen-ai-org/robotdreams/issues/90)) ([8b0e2d6](https://github.com/acumen-ai-org/robotdreams/commit/8b0e2d607a586208a46f79ee6193a9daf7609b1b))

## [0.1.9](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.8...v0.1.9) (2026-12-12)


### Bug Fixes

* **deps:** update every dependency to its latest release ([#87](https://github.com/acumen-ai-org/robotdreams/issues/87)) ([2b2491c](https://github.com/acumen-ai-org/robotdreams/commit/2b2491c0cd639fc984c640436dee8a6fc782da0e))
* **deps:** upgrade alpine packages in the runtime image ([#86](https://github.com/acumen-ai-org/robotdreams/issues/86)) ([668ce23](https://github.com/acumen-ai-org/robotdreams/commit/668ce23e5f44a37f1ec49e1a2b519417130a7831))

## [0.1.8](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.7...v0.1.8) (2026-11-27)


### Bug Fixes

* **deps:** update every dependency to its latest release ([#76](https://github.com/acumen-ai-org/robotdreams/issues/76)) ([9957c8b](https://github.com/acumen-ai-org/robotdreams/commit/9957c8b1f4d39c7b9f58015670912112e55c966a))

## [0.1.7](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.6...v0.1.7) (2026-10-09)


### Features

* **server:** remove a scope from a control plane ([#53](https://github.com/acumen-ai-org/robotdreams/issues/53)) ([2ff849b](https://github.com/acumen-ai-org/robotdreams/commit/2ff849b246eb8b03248a461b4d45053cd721e9aa))


### Bug Fixes

* **deps:** golang.org/x/net v0.60.0 for GO-2026-6617 ([#54](https://github.com/acumen-ai-org/robotdreams/issues/54)) ([1249005](https://github.com/acumen-ai-org/robotdreams/commit/1249005fbea3b80730e418a50f3e5a344248ec25))

## [0.1.6](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.5...v0.1.6) (2026-10-01)


### Bug Fixes

* **deps:** force lodash-es 4.18 under mermaid's parser ([#48](https://github.com/acumen-ai-org/robotdreams/issues/48)) ([45b8cb3](https://github.com/acumen-ai-org/robotdreams/commit/45b8cb3b0400317bf8f077bcbbf53919b5cba7b9))

## [0.1.5](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.4...v0.1.5) (2026-09-27)


### Bug Fixes

* **identity:** load the key file on windows ([#38](https://github.com/acumen-ai-org/robotdreams/issues/38)) ([1beca6e](https://github.com/acumen-ai-org/robotdreams/commit/1beca6e99307ee67a1330a6bb7bd4e702eefe340))
* **release:** release-please builds the tag it creates ([0429ffa](https://github.com/acumen-ai-org/robotdreams/commit/0429ffa483bd645d9acdc22d541b3198ecfa6daf))

## [0.1.4](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.3...v0.1.4) (2026-09-22)


### Features

* **cli:** delete a worker and revoke its identity ([59841ac](https://github.com/acumen-ai-org/robotdreams/commit/59841acdc34a534f03af5506dcae35432f4c3515))
* **cli:** edit a worker's role after it has connected ([c6f4679](https://github.com/acumen-ai-org/robotdreams/commit/c6f46792220ea8b175ecb642c00613b9e6313f10))

## [0.1.3](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.2...v0.1.3) (2026-09-18)


### Bug Fixes

* **release:** re-runs replace assets; the npm manifest tracks the tag ([08ed004](https://github.com/acumen-ai-org/robotdreams/commit/08ed004b035078a1c3a4eef3c1940a699b967671))

## [0.1.2](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.1...v0.1.2) (2026-09-18)


### Bug Fixes

* **cli:** build on Windows — process groups behind build tags ([ae2fdd0](https://github.com/acumen-ai-org/robotdreams/commit/ae2fdd001401e08cbc56c4e876dd08a84fd8b929)), closes [#6](https://github.com/acumen-ai-org/robotdreams/issues/6)

## [0.1.1](https://github.com/acumen-ai-org/robotdreams/compare/v0.1.0...v0.1.1) (2026-09-18)


### Bug Fixes

* **release:** goreleaser before hook as one shell command ([7ab6617](https://github.com/acumen-ai-org/robotdreams/commit/7ab6617b19832bc4bd89ba51ba7a351e728316ac))

## 0.1.0 (2026-09-18)

The initial public release. Everything below the next heading is what it
contains; the commit history was squashed in under prose titles, which is
why release-please lists only the bootstrap commit here.

### Miscellaneous Chores

* bootstrap the first release ([0c07dd0](https://github.com/acumen-ai-org/robotdreams/commit/0c07dd0a20b7a09189f49b8c94a71ef3a3b0ea70))

## What 0.1.0 contains

Initial public release of Robot Dreams: two primitives (messaging, storage)
and a control plane, plus the Mission Control dashboard.

### Added

- Storage and messaging abstractions, with pluggable backends: embedded
  SQLite, webhook, and Temporal for messaging; local filesystem and
  S3-compatible for storage. Each backend ships a conformance test suite
  (`pkg/messaging/testsuite`, `pkg/storage/testsuite`) so new backends can
  verify they satisfy the shared contract.
- The security/identity core: signed, capability-scoped tokens
  (`pkg/security`, `internal/identity`).
- The Reporting layer: contracts, a report-definition/instance library, and
  the control-plane API surface for it.
- Scheduling: workers register a cron-cadence schedule and the control plane
  sends the message.
- The AgentEnvironment layer and node/organizational-hierarchy vision docs.
- The `dream` CLI, control-plane server, and org chart; `dream simulate` for
  a throwaway control plane; `npm`/`npx` distribution.
- Mission Control: a React dashboard for the control plane, packaged as an
  npm workspace library with embedding seams and a gated publish, including
  Explore, a detail panel, and scoped CSS/routes.
- Node updates, apps, and onboarding templates.

### Changed

- Delegated child workers get a lightweight join for ephemeral workers, and
  the vocabulary gained a delegate role.
- Container image and token-TTL flags for the control plane.

### Security

- Message scopes are now enforced by the API; a report's producer is bound
  to the caller rather than caller-supplied.
- Storage writes are attributed to their author; the advisory-only Category
  field was dropped in favor of that attribution.
- Server shutdown now releases open streams before the backends close,
  avoiding a shutdown race with in-flight messages.
