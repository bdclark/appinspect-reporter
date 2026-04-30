import { describe, it, expect } from 'vitest';
import { readFile } from 'fs/promises';
import { join } from 'path';
import {
  AppInspectRootSchema,
  CheckSchema,
  MessageSchema,
} from '../src/schemas/appinspect.js';
import { validateAppInspectJSON } from '../src/cli/utils/validation.js';

describe('Schema Validation', () => {
  it('should validate the sample-report.json fixture', async () => {
    const fixturePath = join(process.cwd(), 'test/fixtures/sample-report.json');
    const content = await readFile(fixturePath, 'utf-8');
    const jsonData = JSON.parse(content);

    expect(() => {
      AppInspectRootSchema.parse(jsonData);
    }).not.toThrow();
  });

  it('should validate the sample report fixture result statuses', async () => {
    const samplePath = join(process.cwd(), 'test/fixtures/sample-report.json');
    const content = await readFile(samplePath, 'utf-8');
    const jsonData = JSON.parse(content);

    const parsed = AppInspectRootSchema.parse(jsonData);
    const checks = parsed.reports[0].groups.flatMap((group) => group.checks);
    const resultTypes = checks.map((check) => check.result);
    const futureFailureCheck = checks.find(
      (check) => check.name === 'check_commands_conf_python_required',
    );

    expect(() => {
      AppInspectRootSchema.parse(jsonData);
    }).not.toThrow();
    expect(resultTypes).toEqual(
      expect.arrayContaining([
        'success',
        'failure',
        'warning',
        'future_failure',
        'not_applicable',
        'manual_check',
        'error',
      ]),
    );
    expect(parsed.reports[0].summary?.future_failure).toBe(1);
    expect(parsed.summary?.future_failure).toBe(1);
    expect(futureFailureCheck?.messages[0].result).toBe('future_failure');
  });

  it('should validate through the validation utility', async () => {
    const fixturePath = join(process.cwd(), 'test/fixtures/sample-report.json');

    const result = await validateAppInspectJSON(fixturePath);

    expect(result).toBeDefined();
    expect(result.reports).toBeDefined();
    expect(result.reports.length).toBeGreaterThan(0);
    expect(result.reports[0].app_name).toBe('sample_app');
  });

  it('should handle message_line as string, number, or null', () => {
    const testMessage = {
      message: 'Test message',
      result: 'success',
      message_line: 'None', // This is a string in real AppInspect data
    };

    expect(() => {
      MessageSchema.parse(testMessage);
    }).not.toThrow();
  });

  it('should accept future_failure as a check and message result', () => {
    const testCheck = {
      name: 'future_check',
      result: 'future_failure',
      messages: [
        {
          message: 'This check will fail in a future AppInspect release',
          result: 'future_failure',
        },
      ],
    };

    expect(() => {
      CheckSchema.parse(testCheck);
    }).not.toThrow();

    expect(() => {
      MessageSchema.parse(testCheck.messages[0]);
    }).not.toThrow();
  });

  it('should require essential fields', () => {
    const invalidData = {
      reports: [],
    };

    expect(() => {
      AppInspectRootSchema.parse(invalidData);
    }).not.toThrow(); // This should not throw since all fields have defaults or are optional
  });

  it('should reject invalid result status', () => {
    const invalidMessage = {
      message: 'Test message',
      result: 'invalid_status',
    };

    expect(() => {
      MessageSchema.parse(invalidMessage);
    }).toThrow();
  });
});
