#!/usr/bin/env node

/**
 * Development server with live reload for Game of Life project
 *
 * Features:
 * - Serves static files from current directory
 * - Live reload via WebSocket when files change
 * - Configurable port via PORT environment variable
 * - Binds only to 127.0.0.1 for security
 * - HTTP request logging with Morgan
 */

const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');
const fs = require('fs');
const chokidar = require('chokidar');
const morgan = require('morgan');

// Configuration
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const WATCH_PATTERNS = ['**/*.html', '**/*.css', '**/*.js', '**/*.json'];
const IGNORE_PATTERNS = ['node_modules/**', '.git/**'];

// Create Express app
const app = express();
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// HTTP request logging
app.use(morgan('dev'));

// Inject WebSocket live reload script into index.html
function injectLiveReloadScript(html) {
  if (!html.includes('</body>')) return html;
  const wsScript = `
        <script>
          (function() {
            const ws = new WebSocket('ws://' + window.location.host);

            ws.onopen = function() {
              console.log('Live reload WebSocket connected');
            };

            ws.onmessage = function(event) {
              const data = JSON.parse(event.data);
              if (data.type === 'reload') {
                console.log('Live reload triggered by:', data.file);
                window.location.reload();
              }
            };

            ws.onerror = function(error) {
              console.error('Live reload WebSocket error:', error);
            };

            ws.onclose = function() {
              console.log('Live reload WebSocket disconnected');
              // Attempt reconnect after 1 second
              setTimeout(() => {
                window.location.reload();
              }, 1000);
            };
          })();
        </script>
      `;
  return html.replace('</body>', wsScript + '\n</body>');
}

// Serve index.html with live-reload WebSocket script before static middleware
app.get(['/', '/index.html'], (req, res) => {
  const indexPath = path.join(__dirname, 'index.html');
  if (fs.existsSync(indexPath)) {
    const html = fs.readFileSync(indexPath, 'utf8');
    res.type('html').send(injectLiveReloadScript(html));
  } else {
    res.status(404).send('index.html not found');
  }
});

// Serve static files from current directory
app.use(express.static(__dirname));

// WebSocket connection handling
const clients = new Set();

wss.on('connection', ws => {
  clients.add(ws);

  ws.on('close', () => {
    clients.delete(ws);
  });

  ws.on('error', error => {
    console.error('WebSocket error:', error);
  });
});

// File watching for live reload
const watcher = chokidar.watch(WATCH_PATTERNS, {
  ignored: IGNORE_PATTERNS,
  persistent: true,
  ignoreInitial: true,
  cwd: __dirname,
});

watcher.on('change', filePath => {
  console.log(`File changed: ${filePath}`);

  // Notify all connected clients to reload
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ type: 'reload', file: filePath }));
    }
  });
});

watcher.on('error', error => {
  console.error('File watcher error:', error);
});

// Graceful shutdown handling
const shutdown = () => {
  console.log('\nShutting down server...');

  // Close WebSocket server
  wss.close(() => {
    console.log('WebSocket server closed');
  });

  // Close file watcher
  watcher.close().then(() => {
    console.log('File watcher closed');
  });

  // Close HTTP server
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });

  // Force exit after 5 seconds
  setTimeout(() => {
    console.error('Forcing shutdown...');
    process.exit(1);
  }, 5000);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Start server
server.listen(PORT, HOST, () => {
  const displayHost = HOST === '0.0.0.0' ? '127.0.0.1' : HOST;
  console.log(`Development server running at http://${displayHost}:${PORT}`);
  if (HOST === '0.0.0.0') {
    console.log(`(Listening on all interfaces: http://0.0.0.0:${PORT})`);
  }
  console.log(`Watching files: ${WATCH_PATTERNS.join(', ')}`);
  console.log(`Press Ctrl+C to stop\n`);
});

// Handle server errors
server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try a different port:`);
    console.error(`  PORT=3001 node server.js`);
    process.exit(1);
  } else {
    console.error('Server error:', error);
    process.exit(1);
  }
});
