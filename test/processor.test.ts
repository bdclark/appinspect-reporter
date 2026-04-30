import { describe, it, expect } from 'vitest';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { processAppInspectData } from '../src/core/processor.js';
import {
  AppInspectRootSchema,
  type AppInspectRoot,
} from '../src/schemas/appinspect.js';

describe('Data Processing', () => {
  const mockAppInspectData: AppInspectRoot = {
    request_id: null,
    reports: [
      {
        app_name: 'Test App',
        app_version: '1.0.0',
        app_author: 'Test Author',
        app_description: 'Test Description',
        app_hash: 'test123',
        app_package_id: 'test_app',
        metrics: {
          start_time: '2025-08-05T10:00:00.000000',
          end_time: '2025-08-05T10:01:00.000000',
          execution_time: 60.0,
        },
        run_parameters: {
          mode: 'test',
        },
        groups: [
          {
            name: 'test_group',
            description: 'Test Group',
            checks: [
              {
                name: 'test_check',
                description: 'Test Check',
                result: 'success',
                tags: ['test', 'validation'],
                messages: [],
              },
              {
                name: 'failing_check',
                description: 'Failing Check',
                result: 'failure',
                tags: ['test'],
                messages: [
                  {
                    message: 'Test failure message',
                    result: 'failure',
                    code: 'TEST-001',
                    filename: 'test.conf',
                    line: 10,
                    message_filename: 'test.conf',
                    message_line: 10,
                  },
                ],
              },
            ],
          },
        ],
        summary: {
          success: 1,
          failure: 1,
          warning: 0,
          future_failure: 0,
          not_applicable: 0,
          manual_check: 0,
          error: 0,
          skipped: 0,
        },
      },
    ],
    summary: {
      success: 1,
      failure: 1,
      warning: 0,
      future_failure: 0,
      not_applicable: 0,
      manual_check: 0,
      error: 0,
      skipped: 0,
    },
    metrics: {
      start_time: '2025-08-05T10:00:00.000000',
      end_time: '2025-08-05T10:01:00.000000',
      execution_time: 60.0,
    },
  };

  it('should process AppInspect data correctly', () => {
    const result = processAppInspectData(mockAppInspectData);

    expect(result).toBeDefined();
    expect(result.app.name).toBe('Test App');
    expect(result.app.version).toBe('1.0.0');
    expect(result.app.author).toBe('Test Author');
    expect(result.app.description).toBe('Test Description');
    expect(result.app.hash).toBe('test123');
    expect(result.app.packageId).toBe('test_app');
  });

  it('should extract checks from groups', () => {
    const result = processAppInspectData(mockAppInspectData);

    expect(result.checks).toHaveLength(2);
    expect(result.checks[0].name).toBe('test_check');
    expect(result.checks[1].name).toBe('failing_check');
  });

  it('should preserve groups', () => {
    const result = processAppInspectData(mockAppInspectData);

    expect(result.groups).toHaveLength(1);
    expect(result.groups[0].name).toBe('test_group');
  });

  it('should extract filter options', () => {
    const result = processAppInspectData(mockAppInspectData);

    expect(result.filters.resultTypes).toContain('success');
    expect(result.filters.resultTypes).toContain('failure');
    expect(result.filters.tags).toContain('test');
    expect(result.filters.tags).toContain('validation');
    expect(result.filters.groups).toContain('test_group');
  });

  it('should preserve metadata', () => {
    const result = processAppInspectData(mockAppInspectData);

    expect(result.metadata.startTime).toBe('2025-08-05T10:00:00.000000');
    expect(result.metadata.endTime).toBe('2025-08-05T10:01:00.000000');
    expect(result.metadata.executionTime).toBe(60.0);
    expect(result.metadata.runParameters).toEqual({ mode: 'test' });
    expect(result.metadata.requestId).toBeNull();
  });

  it('should use report summary over root summary', () => {
    const result = processAppInspectData(mockAppInspectData);

    expect(result.summary.success).toBe(1);
    expect(result.summary.failure).toBe(1);
  });

  it('should process future_failure from the AppInspect sample', async () => {
    const samplePath = join(process.cwd(), 'appinspect-sample.json');
    const content = await readFile(samplePath, 'utf-8');
    const sampleData = AppInspectRootSchema.parse(JSON.parse(content));

    const result = processAppInspectData(sampleData);

    expect(result.summary.future_failure).toBe(2);
    expect(result.filters.resultTypes).toContain('future_failure');
    expect(
      result.checks.filter((check) => check.result === 'future_failure'),
    ).toHaveLength(2);
  });

  it('should calculate future_failure summary counts when summaries are absent', () => {
    const dataWithoutSummary: AppInspectRoot = {
      reports: [
        {
          groups: [
            {
              name: 'future_group',
              checks: [
                {
                  name: 'future_check',
                  result: 'future_failure',
                  messages: [
                    {
                      message: 'Will become a failure later',
                      result: 'future_failure',
                    },
                  ],
                },
                {
                  name: 'warning_check',
                  result: 'warning',
                  messages: [],
                },
              ],
            },
          ],
        },
      ],
    };

    const result = processAppInspectData(dataWithoutSummary);

    expect(result.summary.future_failure).toBe(1);
    expect(result.summary.warning).toBe(1);
  });

  it('should handle missing reports', () => {
    const emptyData: AppInspectRoot = {
      reports: [],
    };

    expect(() => {
      processAppInspectData(emptyData);
    }).toThrow('No reports found in AppInspect data');
  });
});
