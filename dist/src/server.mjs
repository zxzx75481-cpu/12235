import { createServer } from 'node:http';
import service from '../service.mjs';
const port = service.port();
const server = createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
        res.end(`<!doctype html><html><head><title>magical-mauve-badger</title></head>` +
            `<body><h1>magical-mauve-badger</h1><p>The app is running on Prisma Compute.</p></body></html>`);
        return;
    }
    res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(`ok ${req.method} ${req.url}`);
});
server.listen(port, '0.0.0.0', () => {
    console.log(`magical-mauve-badger listening on 0.0.0.0:${port}`);
});
