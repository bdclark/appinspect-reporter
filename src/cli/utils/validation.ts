import { readFile } from 'fs/promises';
import { z } from 'zod';
import { AppInspectRootSchema } from '../../schemas/appinspect.js';
import type { AppInspectRoot } from '../../schemas/appinspect.js';

export async function validateAppInspectJSON(filePath: string): Promise<AppInspectRoot> {
  try {
    const content = await readFile(filePath, 'utf-8');
    const jsonData = JSON.parse(content);
    
    // Validate against schema
    const validatedData = AppInspectRootSchema.parse(jsonData);
    
    return validatedData;
  } catch (error) {
    if (error instanceof z.ZodError) {
      const issues = error.issues.map(issue => 
        `${issue.path.join('.')}: ${issue.message}`
      ).join('\n');
      throw new Error(`Invalid AppInspect JSON format:\n${issues}`);
    }
    
    if (error instanceof SyntaxError) {
      throw new Error(`Invalid JSON syntax: ${error.message}`);
    }
    
    throw error;
  }
}

export function handleError(error: unknown, context: string): never {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`❌ ${context}: ${message}`);
  process.exit(1);
}
