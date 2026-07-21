import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(projectDir, 'index.html');
const outputDir = path.join(projectDir, 'dist', 'server');
const outputPath = path.join(outputDir, 'index.js');
const html = await readFile(sourcePath, 'utf8');

const worker = `const html = ${JSON.stringify(html)};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== '/' && url.pathname !== '/index.html') {
      return new Response('Not found', { status: 404 });
    }

    return new Response(html, {
      headers: {
        'content-type': 'text/html; charset=UTF-8',
        'cache-control': 'public, max-age=0, must-revalidate',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'strict-origin-when-cross-origin'
      }
    });
  }
};
`;

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, worker, 'utf8');
console.log(`Built ${path.relative(projectDir, outputPath)}`);
