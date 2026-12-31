# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Changed

- Moved to the current Companion module API.
- Removed the **Source Active** option of the feedback, which did nothing.

### Fixed

- The module keeps trying to connect when NDI Controller is not running yet.
- The connection status shows whether NDI Controller answers.
- A changed address or port is used right away.

## [1.0.2]

- Last release for Companion 2.
