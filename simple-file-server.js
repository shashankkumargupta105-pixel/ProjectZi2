const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Parse URL
  const url = req.url;
  const filePath = path.join('/home/z/my-project', url);

  console.log(`Request for: ${url}`);

  // Check if file exists
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    // Get file extension
    const ext = path.extname(filePath);
    
    // Set appropriate content type
    let contentType = 'text/plain';
    if (ext === '.html') contentType = 'text/html';
    else if (ext === '.css') contentType = 'text/css';
    else if (ext === '.js') contentType = 'application/javascript';
    else if (ext === '.json') contentType = 'application/json';
    else if (ext === '.png') contentType = 'image/png';
    else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
    else if (ext === '.gif') contentType = 'image/gif';
    else if (ext === '.svg') contentType = 'image/svg+xml';

    // Read and serve file
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end('Error reading file');
      } else {
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  } else if (url === '/' || url === '/index.html') {
    // Serve directory listing
    const projectPath = '/home/z/my-project/safevision-ai-complete';
    
    if (fs.existsSync(projectPath)) {
      const files = fs.readdirSync(projectPath);
      let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>SafeVision AI Project Files</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .file-list { background: #f5f5f5; padding: 15px; border-radius: 5px; }
                .file-item { padding: 8px; border-bottom: 1px solid #ddd; }
                .file-item a { text-decoration: none; color: #0066cc; }
                .file-item a:hover { text-decoration: underline; }
                h1 { color: #333; }
            </style>
        </head>
        <body>
            <h1>SafeVision AI Project Files</h1>
            <p>Click on any file to view its content:</p>
            <div class="file-list">
      `;
      
      files.forEach(file => {
        const filePath = path.join(projectPath, file);
        const isDirectory = fs.statSync(filePath).isDirectory();
        const link = isDirectory ? `${file}/` : file;
        const icon = isDirectory ? '📁' : '📄';
        html += `<div class="file-item"><a href="${link}">${icon} ${link}</a></div>`;
      });
      
      html += `
            </div>
            <h2>Download Options</h2>
            <p>You can download the complete project using these links:</p>
            <ul>
                <li><a href="/safevision-ai-project.zip">Download ZIP (113KB)</a></li>
                <li><a href="/safevision-ai-project.tar.gz">Download TAR.GZ (67KB)</a></li>
            </ul>
        </body>
        </html>
      `;
      
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(html);
    } else {
      res.writeHead(404);
      res.end('Project directory not found');
    }
  } else {
    res.writeHead(404);
    res.end('File not found');
  }
});

server.listen(PORT, () => {
  console.log(`File server running at http://localhost:${PORT}`);
  console.log(`Access the SafeVision AI project files at: http://localhost:${PORT}`);
  console.log(`Press Ctrl+C to stop the server`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  server.close(() => {
    console.log('Server stopped');
    process.exit(0);
  });
});