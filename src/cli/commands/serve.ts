import { Command } from 'commander';
import { existsSync } from 'fs';
import { resolve } from 'path';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join, extname } from 'path';
import { exec } from 'child_process';
import { Socket } from 'net';

export const serveCommand = new Command('serve')
  .description('Serve a generated HTML report locally')
  .argument('<report-dir>', 'Path to the generated report directory')
  .option('-p, --port <number>', 'Port to serve on', '3000')
  .option('-h, --host <string>', 'Host to serve on', 'localhost')
  .option('--open', 'Automatically open browser')
  .action(
    async (
      reportDir: string,
      options: { port: string; host: string; open?: boolean },
    ) => {
      try {
        // Validate report directory exists
        const reportPath = resolve(reportDir);
        if (!existsSync(reportPath)) {
          console.error(`Error: Report directory not found: ${reportPath}`);
          console.log(
            '\n💡 Tip: Run "appinspect-reporter generate <json-file>" first to create a report.',
          );
          process.exit(1);
        }

        // Check if index.html exists
        const indexPath = join(reportPath, 'index.html');
        if (!existsSync(indexPath)) {
          console.error(`Error: No index.html found in: ${reportPath}`);
          console.log(
            '\n💡 Tip: Make sure this is a generated report directory.',
          );
          process.exit(1);
        }

        // Start simple HTTP server
        const port = parseInt(options.port, 10);

        const server = createServer(async (req, res) => {
          try {
            const filePath = req.url === '/' ? '/index.html' : req.url;
            const fullPath = join(reportPath, filePath!);

            // Simple MIME type detection
            const ext = extname(fullPath);
            const mimeTypes: Record<string, string> = {
              '.html': 'text/html',
              '.js': 'text/javascript',
              '.css': 'text/css',
              '.json': 'application/json',
              '.md': 'text/markdown',
            };

            const contentType = mimeTypes[ext] || 'text/plain';

            if (existsSync(fullPath)) {
              const content = await readFile(fullPath);
              res.writeHead(200, {
                'Content-Type': contentType,
                Connection: 'close', // Tell browser to close connection
              });
              res.end(content);
            } else {
              res.writeHead(404, {
                'Content-Type': 'text/plain',
                Connection: 'close',
              });
              res.end('File not found');
            }
          } catch (error) {
            res.writeHead(500, {
              'Content-Type': 'text/plain',
              Connection: 'close',
            });
            res.end('Internal server error');
          }
        });

        // Track connections for clean shutdown
        const connections = new Set<Socket>();

        // Track all connections
        server.on('connection', (socket: Socket) => {
          connections.add(socket);
          socket.on('close', () => {
            connections.delete(socket);
          });
        });

        server.listen(port, options.host, () => {
          const url = `http://${options.host}:${port}`;
          console.log(`🚀 Server running at ${url}`);
          console.log('📊 AppInspect report is now available in your browser');
          console.log('Press Ctrl+C to stop the server');

          if (options.open) {
            // Try to open browser (optional dependency)
            try {
              const command =
                process.platform === 'darwin'
                  ? 'open'
                  : process.platform === 'win32'
                    ? 'start'
                    : 'xdg-open';
              exec(`${command} ${url}`);
            } catch (error) {
              console.log(`Please open ${url} in your browser`);
            }
          }
        });

        // Handle graceful shutdown with timeout
        process.on('SIGINT', () => {
          console.log('\n🛑 Shutting down server...');

          // Destroy all active connections immediately
          for (const socket of connections) {
            socket.destroy();
          }

          server.close(() => {
            console.log('✅ Server stopped');
            process.exit(0);
          });

          // Fallback timeout in case server.close() hangs
          setTimeout(() => {
            console.log('⚠️  Force stopping server...');
            process.exit(0);
          }, 1000);
        });
      } catch (error) {
        console.error(
          '❌ Failed to serve report:',
          error instanceof Error ? error.message : error,
        );
        process.exit(1);
      }
    },
  );
