import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(projectDir, 'index.html');
const outputDir = path.join(projectDir, 'dist', 'server');
const outputPath = path.join(outputDir, 'index.js');
const html = await readFile(sourcePath, 'utf8');
let recommendations = null;
try {
  recommendations = await readFile(path.join(projectDir, 'recommendations.json'), 'utf8');
} catch {}
const soundDir = path.join(projectDir, 'assets', 'sfx');
const soundFiles = (await readdir(soundDir)).filter((name) => name.endsWith('.wav'));
const assets = {};
for (const name of soundFiles) {
  assets[`/assets/sfx/${name}`] = {
    contentType: 'audio/wav',
    body: (await readFile(path.join(soundDir, name))).toString('base64')
  };
}
const characterDir = path.join(projectDir, 'assets', 'characters');
const characterFiles = (await readdir(characterDir)).filter((name) => name.endsWith('.png'));
for (const name of characterFiles) {
  assets[`/assets/characters/${name}`] = {
    contentType: 'image/png',
    body: (await readFile(path.join(characterDir, name))).toString('base64')
  };
}

const worker = `const html = ${JSON.stringify(html)};
const assets = ${JSON.stringify(assets)};
const recommendations = ${JSON.stringify(recommendations)};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (recommendations && url.pathname === '/recommendations.json') {
      return new Response(recommendations, {
        headers: {
          'content-type': 'application/json; charset=UTF-8',
          'cache-control': 'public, max-age=0, must-revalidate',
          'x-content-type-options': 'nosniff'
        }
      });
    }
    const asset = assets[url.pathname];
    if (asset) {
      const binary = atob(asset.body);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return new Response(bytes, {
        headers: {
          'content-type': asset.contentType,
          'cache-control': 'public, max-age=31536000, immutable',
          'x-content-type-options': 'nosniff'
        }
      });
    }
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
