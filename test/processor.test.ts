import { describe, it, expect } from 'vitest';
import { processAppInspectData } from '../src/core/processor.js';
import type { AppInspectRoot } from '../src/schemas/appinspect.js';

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
          execution_time: 60.0
        },
        run_parameters: {
          mode: 'test'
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
                groups: ['test_group'],
                messages: []
              },
              {
                name: 'failing_check',
                description: 'Failing Check',
                result: 'failure',
                tags: ['test'],
                groups: ['test_group'],
                messages: [
                  {
                    message: 'Test failure message',
                    result: 'failure',
                    code: 'TEST-001',
                    filename: 'test.conf',
                    line: 10,
                    message_filename: 'test.conf',
                    message_line: 10
                  }
                ]
              }
            ]
          }
        ],
        summary: {
          success: 1,
          failure: 1,
          warning: 0,
          not_applicable: 0,
          manual_check: 0,
          error: 0,
          skipped: 0
        }
      }
    ],
    summary: {
      success: 1,
      failure: 1,
      warning: 0,
      not_applicable: 0,
      manual_check: 0,
      error: 0,
      skipped: 0
    },
    metrics: {
      start_time: '2025-08-05T10:00:00.000000',
      end_time: '2025-08-05T10:01:00.000000',
      execution_time: 60.0
    }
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
    expect(result.groups[0].checks).toHaveLength(2);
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

  it('should handle missing reports', () => {
    const emptyData: AppInspectRoot = {
      reports: []
    };

    expect(() => {
      processAppInspectData(emptyData);
    }).toThrow('No reports found in AppInspect data');
  });
});
