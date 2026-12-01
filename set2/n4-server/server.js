const http = require('node:http');

const port = 8000;
const pages = {
  '/': '<h1>Welcome!</h1><p>Bhing Marrie Claire S. Untal</p><p>IV BSIT-C</p>',
  '/about': '<h1>About</h1><p>I am a student learning Node.js and backend development.</p>',
  '/contact': '<h1>Contact</h1><p>Contact: jlxcabangon@gmail.com</p>',
};

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;
  const page = pages[pathname];
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  if (page) {
    response.writeHead(200);
    response.end(`<!doctype html><html><head><title>${pathname === '/' ? 'Home' : pathname.slice(1)}</title></head><body>${page}</body></html>`);
    return;
  }
  response.writeHead(404);
  response.end('<!doctype html><html><body><h1>Page not found</h1></body></html>');
});

server.listen(port, () => console.log(`N4 server running at http://localhost:${port}`));