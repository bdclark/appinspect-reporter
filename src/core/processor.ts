import type {
  AppInspectRoot,
  ProcessedReport,
  FilterOptions,
  Group,
  Check,
  ProcessedCheck,
  SourceGroup,
  AppInspectReport,
  ResultStatus,
  Summary,
} from '../schemas/appinspect.js';

export function processAppInspectData(data: AppInspectRoot): ProcessedReport {
  // Get the first report from the reports array
  const report = data.reports?.[0];

  if (!report) {
    throw new Error('No reports found in AppInspect data');
  }

  // Extract groups and checks
  const [groups, checks] = extractAllChecks(report.groups);

  // Extract filter options from the data
  const filters = extractFilterOptions(report);

  // Process and normalize the data
  const processedReport: ProcessedReport = {
    app: {
      name: report.app_name || 'Unknown App',
      version: report.app_version || 'Unknown',
      author: report.app_author || 'Unknown',
      description: report.app_description || 'No description available',
      hash: report.app_hash,
      packageId: report.app_package_id,
    },
    summary: report.summary ||
      data.summary || {
        success: 0,
        failure: 0,
        warning: 0,
        future_failure: 0,
        not_applicable: 0,
        manual_check: 0,
        error: 0,
        skipped: 0,
      },
    groups: groups || [],
    checks: checks || [],
    filters,
    metadata: {
      startTime: report.metrics?.start_time || data.metrics?.start_time,
      endTime: report.metrics?.end_time || data.metrics?.end_time,
      executionTime:
        report.metrics?.execution_time || data.metrics?.execution_time,
      runParameters: report.run_parameters,
      requestId: data.request_id,
    },
  };

  // If summary is empty, calculate from checks
  if (isEmptySummary(processedReport.summary)) {
    processedReport.summary = calculateSummaryFromChecks(
      processedReport.checks,
    );
  }

  return processedReport;
}

function extractAllChecks(
  sourceGroups: SourceGroup[],
): [Group[], ProcessedCheck[]] {
  const allGroups: Group[] = [];
  const allChecks: ProcessedCheck[] = [];

  sourceGroups.forEach((group) => {
    // extract name and description for each group
    allGroups.push({
      name: group.name,
      description: group.description || '',
    });

    // extract checks from each group and keep their group name
    if (Array.isArray(group.checks)) {
      group.checks.forEach((check: Check) => {
        allChecks.push({
          ...check,
          groups: [group.name], // Add group name to each check
        });
      });
    }
  });

  return [allGroups, allChecks];
}

function extractFilterOptions(report: AppInspectReport): FilterOptions {
  const resultTypes = new Set<string>();
  const tags = new Set<string>();
  const groups = new Set<string>();

  // Extract from groups and their checks
  report.groups?.forEach((group: SourceGroup) => {
    groups.add(group.name);
    group.checks?.forEach((check: Check) => {
      resultTypes.add(check.result);
      check.tags?.forEach((tag: string) => tags.add(tag));
    });
  });

  return {
    resultTypes: Array.from(resultTypes) as ResultStatus[],
    tags: Array.from(tags).sort(),
    groups: Array.from(groups).sort(),
  };
}

function isEmptySummary(summary: Summary): boolean {
  return Object.values(summary).every((value) => value === 0);
}

function calculateSummaryFromChecks(checks: ProcessedCheck[]): Summary {
  const summary = {
    success: 0,
    failure: 0,
    warning: 0,
    future_failure: 0,
    not_applicable: 0,
    manual_check: 0,
    error: 0,
    skipped: 0,
  };

  checks.forEach((check) => {
    if (summary.hasOwnProperty(check.result)) {
      summary[check.result as keyof typeof summary]++;
    }
  });

  return summary;
}
