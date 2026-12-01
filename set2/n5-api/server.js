const http = require('node:http');

const port = 8000;
const students = [
  { id: 1, name: 'Jordan Lee', course: 'ELEC 3' },
  { id: 2, name: 'Sam Taylor', course: 'ELEC 4' },
  { id: 3, name: 'Casey Morgan', course: 'ELEC 3' },
];

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.on('data', (chunk) => { body += chunk; });
    request.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Request body must contain valid JSON.'));
      }
    });
    request.on('error', reject);
  });
}

const server = http.createServer(async (request, response) => {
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
    try {
      const body = await readJson(request);
      if (typeof body.name !== 'string' || typeof body.course !== 'string') {
        return sendJson(response, 400, { message: 'name and course are required as strings.' });
      }
      const student = { id: Math.max(0, ...students.map((item) => item.id)) + 1, name: body.name, course: body.course };
      students.push(student);
      return sendJson(response, 201, student);
    } catch (error) {
      return sendJson(response, 400, { message: error.message });
    }
  }

  if (request.method === 'PUT' && id !== null) {
    try {
      const body = await readJson(request);
      if (typeof body.name !== 'string' || typeof body.course !== 'string') {
        return sendJson(response, 400, { message: 'name and course are required as strings.' });
      }
      students[index] = { ...students[index], name: body.name, course: body.course };
      return sendJson(response, 200, students[index]);
    } catch (error) {
      return sendJson(response, 400, { message: error.message });
    }
  }

  if (request.method === 'DELETE' && id !== null) {
    const [removed] = students.splice(index, 1);
    return sendJson(response, 200, removed);
  }

  return sendJson(response, 405, { message: 'Method not allowed.' });
});

server.listen(port, () => console.log(`N5 API running at http://localhost:${port}`));