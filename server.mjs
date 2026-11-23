import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
export const server = createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }); response.end(); return; }
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const pagePath = pathname === '/' ? '/index.html' : /^\/orcamento\/?$/.test(pathname) ? '/orcamento/index.html' : pathname;
    const filePath = resolve(root, '.' + pagePath);
    const relative = filePath.slice(root.length + 1);
    if (!filePath.startsWith(root + sep) || relative.split(/[\\/]/).some(part => part.startsWith('.')) || !mime[extname(filePath)]) { response.writeHead(404); response.end('Não encontrado'); return; }
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('Not a file');
    const data = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': mime[extname(filePath)], 'Content-Length': data.length, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch { response.writeHead(404); response.end('Não encontrado'); }
});

const port = Number(globalThis.process?.env.PORT || 3000);
server.listen(port, '127.0.0.1', () => console.log('Wander Tech: http://localhost:' + port));
