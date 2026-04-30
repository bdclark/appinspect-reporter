import { z } from 'zod';

// Result status enum
export const ResultStatus = z.enum([
  'success',
  'failure',
  'warning',
  'future_failure',
  'not_applicable',
  'manual_check',
  'error',
]);
export type ResultStatus = z.infer<typeof ResultStatus>;

// Message schema
export const MessageSchema = z.object({
  code: z.string().optional(),
  message: z.string(),
  result: ResultStatus,
  filename: z.string().optional(),
  line: z.number().optional(),
  message_filename: z.string().optional(),
  message_line: z.union([z.number(), z.string(), z.null()]).optional(),
});

export type Message = z.infer<typeof MessageSchema>;

// Check schema
export const CheckSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  result: ResultStatus,
  messages: z.array(MessageSchema).default([]),
});

export type Check = z.infer<typeof CheckSchema>;

// Processed Check schema
export const ProcessedCheckSchema = CheckSchema.extend({
  groups: z.array(z.string()).default([]),
});

export type ProcessedCheck = z.infer<typeof ProcessedCheckSchema>;

// Group schema
export const GroupSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  // checks: z.array(CheckSchema).default([]),
});

export type Group = z.infer<typeof GroupSchema>;

// Source Group schema (for source data)
export const SourceGroupSchema = GroupSchema.extend({
  checks: z.array(CheckSchema).default([]),
});

export type SourceGroup = z.infer<typeof SourceGroupSchema>;

// App info schema
export const AppInfoSchema = z.object({
  app_name: z.string().optional(),
  app_version: z.string().optional(),
  app_author: z.string().optional(),
  app_description: z.string().optional(),
  app_hash: z.string().optional(),
  app_package_id: z.string().optional(),
});

export type AppInfo = z.infer<typeof AppInfoSchema>;

// Summary schema
export const SummarySchema = z.object({
  success: z.number().default(0),
  failure: z.number().default(0),
  warning: z.number().default(0),
  future_failure: z.number().default(0),
  not_applicable: z.number().default(0),
  manual_check: z.number().default(0),
  error: z.number().default(0),
  skipped: z.number().default(0),
});

export type Summary = z.infer<typeof SummarySchema>;

// Metrics schema
export const MetricsSchema = z.object({
  start_time: z.string().optional(),
  end_time: z.string().optional(),
  execution_time: z.number().optional(),
});

export type Metrics = z.infer<typeof MetricsSchema>;

// Run Parameters schema
export const RunParametersSchema = z.object({
  included_tags: z.string().array(),
  excluded_tags: z.string().array(),
  checks: z.string().array(),
  appinspect_version: z.string(),
});

export type RunParameters = z.infer<typeof RunParametersSchema>;

// Individual report schema (within reports array)
export const AppInspectReportSchema = z.object({
  app_author: z.string().optional(),
  app_description: z.string().optional(),
  app_hash: z.string().optional(),
  app_name: z.string().optional(),
  app_version: z.string().optional(),
  app_package_id: z.string().optional(),
  metrics: MetricsSchema.optional(),
  run_parameters: RunParametersSchema.optional(),
  groups: z.array(SourceGroupSchema).default([]),
  summary: SummarySchema.optional(),
});

export type AppInspectReport = z.infer<typeof AppInspectReportSchema>;

// Root schema that matches the actual JSON structure
export const AppInspectRootSchema = z.object({
  request_id: z.string().nullable().optional(),
  reports: z.array(AppInspectReportSchema).default([]),
  summary: SummarySchema.optional(),
  metrics: MetricsSchema.optional(),
});

export type AppInspectRoot = z.infer<typeof AppInspectRootSchema>;

// Filter options derived from data
export interface FilterOptions {
  resultTypes: ResultStatus[];
  tags: string[];
  groups: string[];
}

// Processed report data for frontend
export interface ProcessedReport {
  app: {
    name?: string;
    version?: string;
    author?: string;
    description?: string;
    hash?: string;
    packageId?: string;
  };
  summary: Summary;
  groups: Group[];
  checks: ProcessedCheck[];
  filters: FilterOptions;
  metadata: {
    startTime?: string;
    endTime?: string;
    executionTime?: number;
    runParameters?: RunParameters;
    requestId?: string | null;
  };
}
