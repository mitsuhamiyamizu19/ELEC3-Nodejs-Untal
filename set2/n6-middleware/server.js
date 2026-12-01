const http = require('node:http');

const port = 8000;
const students = [
  { id: 1, name: 'Jordan Lee', course: 'ELEC 3' },
  { id: 2, name: 'Sam Taylor', course: 'ELEC 4' },
  { id: 3, name: 'Casey Morgan', course: 'ELEC 3' },
];

function logger(request, response, next) {
  console.log(`${request.method} ${request.url} ${new Date().toISOString()}`);
  next();
}

function jsonHeader(request, response, next) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
}

function bodyParser(request, response, next) {
  let body = '';
  request.on('data', (chunk) => { body += chunk; });
  request.on('end', () => {
    try {
      request.body = body ? JSON.parse(body) : {};
      next();
    } catch {
      response.writeHead(400);
      response.end(JSON.stringify({ message: 'Request body must contain valid JSON.' }));
    }
  });
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode);
  response.end(JSON.stringify(data));
}

function route(request, response) {
  const pathname = new URL(request.url, `http://${request.headers.host}`).pathname;
  const match = pathname.match(/^\/api\/students(?:\/(\d+))?$/);
  if (!match) return sendJson(response, 404, { message: 'Route not found.' });

  const id = match[1] ? Number(match[1]) : null;
  const index = id === null ? -1 : students.findIndex((student) => student.id === id);
  if (id !== null && index < 0 && request.method !== 'POST') {
    return sendJson(response, 404, { message: 'Student not found.' });
  }
  if (request.method === 'GET' && id === null) return sendJson(response, 200, students);
  if (request.method === 'GET' && id !== null) return sendJson(response, 200, students[index]);

  if (request.method === 'POST' && id === null) {
    const { name, course } = request.body;
    if (typeof name !== 'string' || typeof course !== 'string') {
      return sendJson(response, 400, { message: 'name and course are required as strings.' });
    }
    const student = { id: Math.max(0, ...students.map((item) => item.id)) + 1, name, course };
    students.push(student);
    return sendJson(response, 201, student);
  }
  if (request.method === 'PUT' && id !== null) {
    const { name, course } = request.body;
    if (typeof name !== 'string' || typeof course !== 'string') {
      return sendJson(response, 400, { message: 'name and course are required as strings.' });
    }
    students[index] = { ...students[index], name, course };
    return sendJson(response, 200, students[index]);
  }
  if (request.method === 'DELETE' && id !== null) {
    const [removed] = students.splice(index, 1);
    return sendJson(response, 200, removed);
  }
  return sendJson(response, 405, { message: 'Method not allowed.' });
}

const middleware = [logger, jsonHeader, bodyParser];
const server = http.createServer((request, response) => {
  let current = 0;
  function next() {
    const currentMiddleware = middleware[current++];
    if (currentMiddleware) currentMiddleware(request, response, next);
    else route(request, response);
  }
  next();
});

server.listen(port, () => console.log(`N6 API running at http://localhost:${port}`));