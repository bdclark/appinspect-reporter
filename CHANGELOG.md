# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial CLI implementation with `generate` and `serve` commands
- Interactive React-based report interface with Material-UI
- Comprehensive filtering system (result types, tags, groups)
- Summary dashboard with app information and metrics
- Hierarchical results display with collapsible sections
- Jenkins HTML Publisher plugin compatibility
- TypeScript support throughout the project
- Zod schema validation for AppInspect JSON
- Responsive design for desktop and mobile
- Error handling and graceful degradation

### Features
- Static HTML report generation for CI/CD pipelines
- Local development server with live reloading
- Advanced filtering with AND/OR logic
- Color-coded result indicators
- Detailed check information with messages and file locations
- Self-contained reports with zero external dependencies

## [1.0.0] - 2025-08-05

### Added
- Initial release of AppInspect Reporter
- Core functionality for transforming AppInspect JSON to HTML reports
