const http = require('node:http');

const todos = [{ id: 1, title: 'Learn GitHub Actions well', done: false }];

function createServer() {
  return http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/api/todos') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(todos));
    }
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Not found' }));
  });
}

module.exports = { createServer };
