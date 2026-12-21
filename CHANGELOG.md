# Changelog

The list of commits in this changelog is automatically generated in the release process.
The commits follow the Conventional Commit specification.

## [0.6.2] - 2026-12-21

### ⚙️ Miscellaneous Tasks

- Bump version to v0.6.2
- Bump version to v0.6.2-rc.0
- Update Alpine in Dockerfile (#106)
- Release version bump (#105)

## [0.6.1] - 2026-12-17

### 🚀 Features

- Pin internal workflows (#103)
- Pin internal workflows (#101)
- Add --output-bytes to hash-data for SHAKE (#98)
- Pin Taskfile version (#100)
- Added kms tasks and argument check fixes (#99)

### 🐛 Bug Fixes

- Added sign-format prefix for resolving enum (#102)

### 🚜 Refactor

- Cli telemetry and commands (#94)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.6.1
- Bump version to v0.6.1-rc.0

## [0.6.0] - 2026-11-30

### 🐛 Bug Fixes

- Propagate active trace context over gRPC (#80)

### 🚜 Refactor

- Added sign/verify data command, new API updates (#89)
- Cli command split (#79)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.6.0
- Bump version to v0.6.0-rc.0
- Added npm to dependabot (#81)

## [0.5.0] - 2026-08-26

### 🚀 Features

- SLSA level 3 adjustments (#77)
- Encrypt decrypt data (#76)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.5.0
- Bump version to v0.5.0-rc.0
- Updated CB version (#78)
- Remove OCM variable (#74)

## [0.4.2] - 2026-08-05

### 🐛 Bug Fixes

- Remove unused npm packages in Dockerfile (#73)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.4.2
- Bump version to v0.4.2-rc.0

## [0.4.1] - 2026-08-03

### 🚀 Features

- Allow distributed trace context propagation for dynatrace (#70)
- Api update benchmark (#69)

### 🐛 Bug Fixes

- Make uid in Dockerfile configurable (#71)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.4.1
- Bump version to v0.4.1-rc.0
- Updated packages, override tslib (#72)

## [0.4.0] - 2026-07-24

### 🚀 Features

- Improve Dockerfile for multi-arch builds (#64)

### 🐛 Bug Fixes

- Limit create-github-app-token permissions (#60)

### 🚜 Refactor

- Rename signed certificate attribute and update CLI commands (#65)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.4.0
- Bump version to v0.4.0-rc.0
- Update client dependency to v0.4.0 (#66)
- Update Alpine in Dockerfile (#62)

## [0.3.0] - 2026-06-08

### 🚀 Features

- Add license check (#56)
- Add version sync check workflow (#55)
- Added git hash to version (#51)
- Add dependabot config (#50)
- Version number (#49)

### 🐛 Bug Fixes

- Adjust permission for npm version bump (#58)

### 🚜 Refactor

- Adjust workflow files (#54)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.3.0
- Bump version to v0.3.0-rc.0

## [0.2.3] - 2026-04-24

### 🐛 Bug Fixes

- Adjust release permissions (#47)
- Adjust permissions for docker release (#46)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.2.3
- Bump version to v0.2.3-rc.0
- Updated uuid dependency (#48)

## [0.2.2] - 2026-04-22

### 🐛 Bug Fixes

- Add attestation permission (#45)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.2.2
- Bump version to v0.2.2-rc.0

## [0.2.1] - 2026-04-22

### 🚀 Features

- Added json console exporter (#43)

### 🐛 Bug Fixes

- Changed docker copy path to adhere to tsc rootDir (#42)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.2.1
- Bump version to v0.2.1-rc.0

## [0.2.0] - 2026-04-21

### 🚀 Features

- Added correlationId (#36)
- Use hash tagged actions, fix lint issues (#35)
- Update alpine packages in dockerfile (#33)
- Add workflow lint (#32)
- Create self contained node bundle (#27)
- Add npm version bump workflow (#28)

### 🐛 Bug Fixes

- Adjust workflow permissions (#40)
- Refactor workflow lint action (#37)
- Adjust permissions for nightly workflow (#38)
- Harmonize json output (#34)

### 🚜 Refactor

- Harmonization (#30)

### ⚙️ Miscellaneous Tasks

- Bump version to v0.2.0
- Bump version to v0.2.0-rc.0
- Updated cryptobroker-client dependency (#41)
- Updated tsconfig node to 24, updated packages (#39)
- Update actions to latest versions for Node 24 support (#29)

## [0.1.1-rc1] - 2026-03-26

### 🚀 Features

- Add nightly security scan (#23)
- Updated docker to work with npm (#19)
- Use npm package from registry (#18)
- Added otel tracing for CLI commands (#14)
- Server benchmark (#13)
- Add workflow for generating binary during release (#10)
- Added health status task (#8)
- Implemented status check command (#6)

### 🐛 Bug Fixes

- Add npm ci to install dependencies before other CI tasks (#26)
- Update Dockerfile (#22)
- Harmonize CLI (#25)
- Adjust env file and Taskfile (#21)
- Fixed task command and pretty print benchmark results (#17)
- Renamed healthCheck function (#7)

### 💼 Other

- Otel logging (#15)

### 🚜 Refactor

- Adjust Docker image generation (#11)
- Adjust Task setup (#9)

### ⚙️ Miscellaneous Tasks

- Version updates task rename (#12)

### ◀️ Revert

- Removed configs for using github npm registry (#20)

## [0.1.0] - 2025-12-02

### 🚀 Features

- Add workflow files (#4)

### 🐛 Bug Fixes

- Adjust task test-sign to new path (#5)

### 📚 Documentation

- Updated CLI installation section and taskfile comments

### ⚙️ Miscellaneous Tasks

- Updated the container image name (#3)
- Updated packages for new branch model (#2)
- Addition of GHCR workflow and adjustment of dependencies (#1)
