# Integration

> ⚠️ These integration examples are experimental and not yet verified. Use at your own risk.

## Jenkins Pipeline

```groovy
stage('AppInspect Report') {
    steps {
        sh '#!/bin/bash'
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

## GitHub Actions

```yaml
- name: Generate AppInspect Report
  run: |
    splunk-appinspect inspect app.tar.gz --output-file appinspect.json
    npx appinspect-reporter generate appinspect.json

- name: Upload Report Artifact
  uses: actions/upload-artifact@v4
  with:
    name: appinspect-report
    path: appinspect-report/
```
