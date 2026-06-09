const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const server = http.createServer((req, res) => {
  // Set headers for cross-origin access
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const url = req.url;
  console.log(`Request received: ${req.method} ${url}`);

  // Serve the main project files
  if (url === '/' || url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>SafeVision AI Project Files</title>
          <style>
              body {
                  font-family: Arial, sans-serif;
                  margin: 0;
                  padding: 20px;
                  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  min-height: 100vh;
              }
              .container {
                  max-width: 1200px;
                  margin: 0 auto;
                  background: white;
                  padding: 30px;
                  border-radius: 10px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
              }
              h1 {
                  color: #333;
                  text-align: center;
                  margin-bottom: 30px;
              }
              .download-section {
                  display: grid;
              grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                  gap: 20px;
                  margin-bottom: 30px;
              }
              .download-card {
                  background: #f8f9fa;
                  padding: 20px;
                  border-radius: 8px;
                  border: 2px solid #e9ecef;
                  transition: all 0.3s ease;
              }
              .download-card:hover {
                  border-color: #007bff;
                  transform: translateY(-2px);
              }
              .download-btn {
                  display: inline-block;
                  padding: 12px 24px;
                  background: #007bff;
                  color: white;
                  text-decoration: none;
                  border-radius: 5px;
                  margin: 5px;
                  transition: background 0.3s ease;
              }
              .download-btn:hover {
                  background: #0056b3;
              }
              .file-list {
                  background: #f8f9fa;
                  padding: 20px;
                  border-radius: 8px;
                  margin-top: 20px;
              }
              .file-item {
                  padding: 8px;
                  border-bottom: 1px solid #dee2e6;
                  display: flex;
                  align-items: center;
              }
              .file-item:last-child {
                  border-bottom: none;
              }
              .file-icon {
                  margin-right: 10px;
                  font-size: 18px;
              }
              .instructions {
                  background: #e3f2fd;
                  padding: 20px;
                  border-radius: 8px;
                  margin-top: 20px;
              }
              .code-block {
                  background: #2d3748;
                  color: #e2e8f0;
                  padding: 15px;
                  border-radius: 5px;
                  margin: 10px 0;
                  font-family: 'Courier New', monospace;
                  overflow-x: auto;
              }
          </style>
      </head>
      <body>
          <div class="container">
              <h1>🚀 SafeVision AI Project Files</h1>
              
              <div class="download-section">
                  <div class="download-card">
                      <h3>📦 Complete Project Download</h3>
                      <p>Download the complete SafeVision AI project:</p>
                      <a href="/safevision-ai-project.zip" class="download-btn">Download ZIP (113KB)</a>
                      <a href="/safevision-ai-project.tar.gz" class="download-btn">Download TAR.GZ (67KB)</a>
                  </div>
                  
                  <div class="download-card">
                      <h3>📋 Quick Setup Instructions</h3>
                      <p>Follow these steps to get started:</p>
                      <div class="code-block">
# 1. Download and extract
# 2. Navigate to project directory
# 3. Install dependencies
# 4. Run development server
                      </div>
                  </div>
              </div>

              <div class="instructions">
                  <h3>📖 Setup Instructions</h3>
                  <ol>
                      <li><strong>Download</strong> one of the archive files above</li>
                      <li><strong>Extract</strong> the files to a local directory</li>
                      <li><strong>Open terminal</strong> and navigate to the project folder</li>
                      <li><strong>Install dependencies:</strong> <code>npm install</code></li>
                      <li><strong>Start development server:</strong> <code>npm run dev</code></li>
                      <li><strong>Access the app:</strong> Open <code>http://localhost:3000</code></li>
                  </ol>
              </div>

              <div class="file-list">
                  <h3>📁 Project Structure</h3>
                  <div class="file-item">
                      <span class="file-icon">📄</span>
                      <span><strong>package.json</strong> - Project configuration</span>
                  </div>
                  <div class="file-item">
                      <span class="file-icon">📄</span>
                      <span><strong>src/app/page.tsx</strong> - Main dashboard</span>
                  </div>
                  <div class="file-item">
                      <span class="file-icon">📄</span>
                      <span><strong>src/app/layout.tsx</strong> - Application layout</span>
                  </div>
                  <div class="file-item">
                      <span class="file-icon">📄</span>
                      <span><strong>src/components/</strong> - UI components</span>
                  </div>
                  <div class="file-item">
                      <span class="file-icon">📄</span>
                      <span><strong>src/app/api/</strong> - API routes</span>
                  </div>
                  <div class="file-item">
                      <span class="file-icon">📄</span>
                      <span><strong>prisma/</strong> - Database schema</span>
                  </div>
              </div>
          </div>
      </body>
      </html>
    `);
    return;
  }

  // Handle file downloads
  const filePath = path.join('/home/z/my-project', url);
  
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    
    if (stats.isFile()) {
      const ext = path.extname(filePath);
      const contentType = getContentType(ext);
      
      res.writeHead(200, { 'Content-Type': contentType });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(404);
      res.end('Directory access not allowed');
    }
  } else {
    res.writeHead(404);
    res.end('File not found');
  }
});

function getContentType(ext) {
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain',
    '.md': 'text/markdown'
  };
  return types[ext] || 'application/octet-stream';
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 SafeVision AI File Server running on port ${PORT}`);
  console.log(`📁 Access the files at: http://localhost:${PORT}`);
  console.log(`📦 Download links:`);
  console.log(`   - ZIP: http://localhost:${PORT}/safevision-ai-project.zip`);
  console.log(`   - TAR.GZ: http://localhost:${PORT}/safevision-ai-project.tar.gz`);
  console.log(`⏹️  Press Ctrl+C to stop the server`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✅ Server stopped');
    process.exit(0);
  });
});