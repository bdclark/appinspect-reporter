import { Command } from 'commander';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { validateAppInspectJSON } from '../utils/validation.js';
import { generateReport } from '../../core/generator.js';

export const generateCommand = new Command('generate')
  .description('Generate a static HTML report from AppInspect JSON output')
  .argument('<json-file>', 'Path to the AppInspect JSON file')
  .option(
    '-o, --output-dir <directory>',
    'Output directory for the report',
    './appinspect-report',
  )
  .option('-t, --title <string>', 'Custom title for the report')
  .action(
    async (
      jsonFile: string,
      options: { outputDir: string; title?: string },
    ) => {
      try {
        // Validate input file exists
        const inputPath = resolve(jsonFile);
        if (!existsSync(inputPath)) {
          console.error(`Error: Input file not found: ${inputPath}`);
          process.exit(1);
        }

        // Validate JSON format
        const data = await validateAppInspectJSON(inputPath);

        // Generate the report
        const outputPath = resolve(options.outputDir);
        await generateReport(data, outputPath, options.title);

        console.log(`✅ Report generated successfully at: ${outputPath}`);
        console.log(`📖 Open ${outputPath}/index.html to view the report`);
        console.log(
          `🚀 To serve it locally, run: appinspect-reporter serve "${outputPath}"`,
        );
      } catch (error) {
        if (
          error instanceof Error &&
          error.message.includes('Built web assets not found')
        ) {
          console.error(
            '❌ Build required: Please run "npm run build:web" first to build the React app.',
          );
          console.log(
            '\n💡 The generate command needs the built React app to create rich reports.',
          );
          process.exit(1);
        }
        console.error(
          '❌ Failed to generate report:',
          error instanceof Error ? error.message : error,
        );
        process.exit(1);
      }
    },
  );
