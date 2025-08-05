import { Command } from 'commander';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join, extname } from 'path';
import { validateAppInspectJSON } from '../utils/validation.js';
import { generateTempReport } from '../../core/generator.js';

export const serveCommand = new Command('serve')
  .description('Serve an interactive HTML report locally')
  .argument('<json-file>', 'Path to the AppInspect JSON file')
  .option('-p, --port <number>', 'Port to serve on', '3000')
  .option('-h, --host <string>', 'Host to serve on', 'localhost')
  .option('--open', 'Automatically open browser')
  .action(async (jsonFile: string, options: { port: string; host: string; open?: boolean }) => {
    try {
      // Validate input file exists
      const inputPath = resolve(jsonFile);
      if (!existsSync(inputPath)) {
        console.error(`Error: Input file not found: ${inputPath}`);
        process.exit(1);
      }

      // Validate JSON format
      const data = await validateAppInspectJSON(inputPath);
      
      // Generate temporary report
      const tempDir = await generateTempReport(data);
      
      // Start simple HTTP server
      const port = parseInt(options.port, 10);
      
      const server = createServer(async (req, res) => {
        try {
          let filePath = req.url === '/' ? '/index.html' : req.url;
          const fullPath = join(tempDir, filePath!);
          
          // Simple MIME type detection
          const ext = extname(fullPath);
          const mimeTypes: Record<string, string> = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css',
            '.json': 'application/json',
            '.md': 'text/markdown'
          };
          
          const contentType = mimeTypes[ext] || 'text/plain';
          
          if (existsSync(fullPath)) {
            const content = await readFile(fullPath);
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
          } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('File not found');
          }
        } catch (error) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });
          res.end('Internal server error');
        }
      });
      
      server.listen(port, options.host, () => {
        const url = `http://${options.host}:${port}`;
        console.log(`🚀 Server running at ${url}`);
        console.log('📊 AppInspect report is now available in your browser');
        console.log('Press Ctrl+C to stop the server');
        
        if (options.open) {
          // Try to open browser (optional dependency)
          try {
            const { exec } = require('child_process');
            const command = process.platform === 'darwin' ? 'open' : 
                          process.platform === 'win32' ? 'start' : 'xdg-open';
            exec(`${command} ${url}`);
          } catch (error) {
            console.log(`Please open ${url} in your browser`);
          }
        }
      });

      // Handle graceful shutdown
      process.on('SIGINT', () => {
        console.log('\n🛑 Shutting down server...');
        server.close(() => {
          process.exit(0);
        });
      });

    } catch (error) {
      console.error('❌ Failed to serve report:', error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });
