import { createServer } from 'http'
import { unstableOperationAsync, unstableOperationSync } from './unstableFunctions.mjs';
import { retryFunction } from './retryFunction.mjs';

const hostName = '127.0.0.1';
const port = 3000;

const server = createServer(async (req, res) => {

  if (req.method === 'GET') {
    switch(req.url) {
      case '/':
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('ok');
        break;
      case '/unstable-operation-sync':
        try {
          const result = await retryFunction(unstableOperationSync, 0.5, 3, true)
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ success: true, message: result }));

        }
        catch(err) {
          console.log('err: ', err)
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
        break;
      case '/unstable-operation-async':
        try {
          const result = await retryFunction(unstableOperationAsync, 0.5, 3, true)
          res.writeHead(200, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ success: true, message: result }));
        }
        catch(err) {
          console.log('err: ', err)
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
        break;
      default:
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found')

    }
  }
});



server.listen(port, hostName, () => {
  console.log(`Server is running at http://${hostName}:${port}/`)
});




