import { Command } from 'commander';
import { generateCommand } from './commands/generate.js';
import { serveCommand } from './commands/serve.js';

const program = new Command();

program
  .name('appinspect-reporter')
  .description(
    'Transform Splunk AppInspect CLI JSON output into interactive HTML reports',
  )
  .version('1.0.0');

// Add commands
program.addCommand(generateCommand);
program.addCommand(serveCommand);

// Parse command line arguments
program.parse(process.argv);
