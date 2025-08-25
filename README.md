# AppInspect Reporter

[![npm version](https://badge.fury.io/js/appinspect-reporter.svg)](https://badge.fury.io/js/appinspect-reporter)

A JavaScript utility tool that transforms Splunk AppInspect CLI JSON output into interactive, filterable HTML reports for technical teams to analyze app compliance issues efficiently.

## Features

- 🚀 **CLI Tool**: Generate static reports or serve them locally
- 📊 **Interactive Dashboard**: Summary metrics and app information
- 🔍 **Advanced Filtering**: Filter by result type, tags, and groups
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🏗️ **CI/CD Ready**: Jenkins HTML Publisher plugin compatible
- ⚡ **Performance**: Handles large reports (25,000+ lines) efficiently

## Requirements

- Node.js 16 or higher

## Installation

```bash
npm install -g appinspect-reporter
```

## Usage

### Generate Static Report

Create a static HTML report for CI/CD pipelines or sharing:

```bash
# Basic usage
appinspect-reporter generate report.json

# Custom output directory and title
appinspect-reporter generate report.json --output-dir ./my-report --title "My App Report"
```

### Serve Report Locally

Start a local development server for interactive viewing:

```bash
# Basic usage
appinspect-reporter serve report.json

# Custom port and auto-open browser
appinspect-reporter serve report.json --port 8080 --open
```

## CLI Options

### Generate Command

- `--output-dir <directory>` - Output directory (default: `./appinspect-report`)
- `--title <string>` - Custom report title
- `--help` - Show help

### Serve Command

- `--port <number>` - Port to serve on (default: `3000`)
- `--host <string>` - Host to serve on (default: `localhost`)
- `--open` - Automatically open browser
- `--help` - Show help

## Report Features

### Summary Dashboard

- App information (name, version, author, description)
- Execution time and metadata
- Total checks count and breakdown by result type

### Filtering System

- **Result Types**: Success, Failure, Warning, Not Applicable, Manual Review, Error
- **Tags**: Dynamic list extracted from checks
- **Groups**: Dynamic list of group names
- **Combination Logic**: AND between filter types, OR within each type

### Results Display

- Hierarchical structure (Groups → Checks → Messages)
- Collapsible sections for detailed exploration
- Color-coded result indicators
- Message details with file locations and line numbers

## Integration

### Jenkins Pipeline

```groovy
stage('AppInspect Report') {
    steps {
        sh 'splunk-appinspect inspect app.tar.gz --output-file appinspect.json'
        sh 'npx appinspect-reporter generate appinspect.json'
        publishHTML([
            allowMissing: false,
            alwaysLinkToLastBuild: true,
            keepAll: true,
            reportDir: 'appinspect-report',
            reportFiles: 'index.html',
            reportName: 'AppInspect Report'
        ])
    }
}
```

### GitHub Actions

```yaml
- name: Generate AppInspect Report
  run: |
    splunk-appinspect inspect app.tar.gz --output-file appinspect.json
    npx appinspect-reporter generate appinspect.json --output-dir reports

- name: Upload Report Artifact
  uses: actions/upload-artifact@v3
  with:
    name: appinspect-report
    path: reports/
```

## Development

For detailed development instructions, see [docs/development.md](docs/development.md).

## License

MIT License - see [LICENSE](LICENSE) file for details.
