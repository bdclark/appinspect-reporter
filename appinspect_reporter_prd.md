# Splunk AppInspect Reporter - Product Requirements Document

## 1. Product Overview

### 1.1 Purpose

A JavaScript utility tool that transforms Splunk AppInspect CLI JSON output into interactive, filterable HTML reports for technical teams to analyze app compliance issues efficiently.

### 1.2 Target Users

- Splunk developers
- DevOps engineers
- QA engineers
- CI/CD pipeline maintainers

### 1.3 Success Metrics

- Faster identification of compliance issues
- Seamless CI/CD integration
- Reduced time spent parsing raw JSON output

## 2. Core Features

### 2.1 Command Line Interface

#### Generate Static Report

```bash
npx appinspect-reporter generate <json-file> [options]
```

**Options:**

- `--output-dir <directory>` (default: `./appinspect-report`)
- `--title <string>` (default: extracted from JSON or "AppInspect Report")
- `--help`

**Behavior:**

- Creates a complete static HTML report in the specified directory
- Generates `index.html` as the main entry point
- Includes all necessary assets (CSS, JS) for offline functionality
- Compatible with Jenkins HTML Publisher plugin

#### Serve Report Locally

```bash
npx appinspect-reporter serve <json-file> [options]
```

**Options:**

- `--port <number>` (default: 3000)
- `--host <string>` (default: localhost)
- `--open` (automatically open browser)

**Behavior:**

- Starts local development server
- Serves the same report interface as static generation
- Hot-reloads on JSON file changes (nice-to-have)

### 2.2 Report Interface

#### Summary Dashboard

**Top-level metrics display:**

- Total checks count
- Results breakdown (success/failure/warning/not_applicable)
- Execution time and metadata
- App information (name, version, author, description)

#### Filtering System

**Filter Categories (stateless, URL-based):**

- **Result Type**: Success, Failure, Warning, Not Applicable, Manual Review
- **Tags**: Dynamic list extracted from all checks
- **Groups**: Dynamic list of all group names
- **Combination Logic**: AND logic between filter types, OR within each type

#### Results Display

**Hierarchical Structure:**

- Groups → Checks → Messages
- Collapsible sections (collapsed by default)
- Expandable drill-down for check details
- Color-coded result indicators

**Check Detail View:**

- Check name and description
- Associated tags
- Result status with visual indicators
- All messages with codes (if available)
- Execution context (group membership)

### 2.3 Visual Design Requirements

#### Layout

- Clean, technical interface optimized for readability
- Responsive design (desktop-first, mobile-friendly)
- Consistent with modern development tool aesthetics
- High contrast for accessibility

#### Color Scheme

- **Success**: Green (#28a745)
- **Warning**: Orange/Yellow (#ffc107)
- **Failure**: Red (#dc3545)
- **Not Applicable**: Gray (#6c757d)
- **Manual Review**: Blue (#007bff)

#### Typography

- Monospace fonts for technical content
- Clear hierarchy with appropriate font weights
- Readable at various zoom levels

## 3. Technical Requirements

### 3.1 Performance

- Handle JSON files up to 25,000+ lines efficiently
- Sub-second initial load time for typical reports
- Smooth filtering/sorting operations
- Minimal memory footprint

### 3.2 Compatibility

- Node.js 16+ support
- Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Jenkins HTML Publisher plugin compatibility
- Cross-platform CLI support (Windows, macOS, Linux)

### 3.3 Architecture

- **CLI Framework**: Commander.js
- **Local Server**: `serve` package for lightweight static serving
- **Build Tool**: Vite with TypeScript
- **Frontend**: React with TypeScript
- **UI Library**: Material-UI (MUI)
- **Static Generation**: Vite build with data injection
- **Validation**: Zod for runtime type checking

### 3.4 Distribution

- Published as NPM package with global CLI installation
- Package name: `appinspect-reporter`
- Semantic versioning
- Comprehensive README with usage examples

## 4. Data Handling

### 4.1 Input Validation

- JSON schema validation against expected AppInspect format
- Graceful error handling for malformed files - generate partial reports when possible
- Always attempt to show summary data even if detailed parsing fails
- Clear error messages for debugging with continuation when feasible

### 4.2 Data Processing

- Efficient parsing of large JSON files
- Dynamic extraction of filter options
- Preservation of all original data in output

### 4.3 Output Structure

appinspect-report/
├── index.html          # Main report file
├── assets/
│   ├── styles.css      # All styling
│   ├── script.js       # Interactive functionality
│   └── data.js         # Processed JSON data
└── README.md           # Usage instructions

## 5. User Experience

### 5.1 Workflow Integration

- **Development**: Quick local review with serve command
- **CI/CD**: Static generation for artifact storage
- **Jenkins**: Direct HTML Publisher plugin integration
- **Sharing**: Self-contained reports for easy distribution

### 5.2 Error Handling

- Comprehensive CLI help and usage examples
- Descriptive error messages with suggested solutions
- Graceful degradation for edge cases - prioritize showing summary data
- Partial report generation when sections fail to parse
- Clear indication of any data that couldn't be processed

### 5.3 Documentation

- Clear CLI help output
- README with complete usage examples
- Sample JSON files for testing
- Integration guides for common CI/CD platforms

## 6. Future Considerations

### 6.1 Potential Enhancements

- Multiple file comparison mode
- Historical trend analysis
- Custom report templates
- Export to other formats (PDF, CSV)
- API for programmatic access

### 6.2 Extensibility

- Plugin architecture for custom filters
- Theming system for visual customization
- Integration hooks for other tools

## 7. Success Criteria

### 7.1 Functional Requirements

- ✅ Processes AppInspect JSON files without data loss
- ✅ Generates Jenkins-compatible static reports
- ✅ Provides effective filtering and navigation
- ✅ Handles large files (25k+ lines) performantly

### 7.2 Non-Functional Requirements

- ✅ Sub-3 second CLI execution time
- ✅ Cross-platform compatibility
- ✅ Zero external runtime dependencies in generated reports
- ✅ Intuitive interface requiring no training

## 8. Implementation Phases

### Phase 1 (MVP)

- Basic CLI with generate command
- Static HTML generation
- Core filtering functionality
- Essential visual design

### Phase 2

- Serve command with local development server
- Enhanced UI/UX
- Performance optimizations
- Comprehensive testing

### Phase 3

- Advanced features and polish
- Documentation and examples
- Community feedback integration
- NPM publication

## 9. Technical Specifications

### 9.1 Dependencies

- **Production**: Minimal runtime dependencies
- **Development**: Standard Node.js toolchain
- **Generated Reports**: Zero external dependencies

### 9.2 File Size Targets

- CLI tool: <5MB installed
- Generated reports: <500KB for typical use cases
- Runtime memory: <100MB for large files

### 9.3 Error Recovery

- Partial report generation on non-critical errors (always show summary if possible)
- Detailed logging for troubleshooting
- Fallback rendering for unsupported data structures
- Clear visual indicators for missing or corrupted data sections
