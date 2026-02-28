// example-simple-server.js
// Minimal Node HTTP server that always returns a tiny HTML page.
// Purpose: show the absolute minimum required to serve a page.

import http from "http";
const PORT = process.env.PORT || 3000;

const html = "<html><body>Hello!</body></html>";

const server = http.createServer((req, res) => {
  // Always respond with the same small HTML page.
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

server.listen(PORT, () => {
  console.log(`Simple server listening on http://localhost:${PORT}`);
});/