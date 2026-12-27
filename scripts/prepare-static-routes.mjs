import { copyFile, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Provide explicit static entry points to the Angular SPA even on a Workers
// deployment without single-page-application fallback. Do not copy private
// account routes or replace media directories.
export const publicRoutes = ['demonstracoes', 'sobre', 'licenciamento', 'faq', 'contato', 'privacidade'];

export async function prepareStaticRoutes(directory = 'dist') {
  const root = resolve(directory);
  const index = resolve(root, 'index.html');
  const html = await readFile(index, 'utf8');
  if (!/<base\s+href=["']\/["']/.test(html) || !html.includes('sd-root')) {
    throw new Error('Expected the built Angular index with base href="/"');
  }
  await Promise.all(publicRoutes.map(route => copyFile(index, resolve(root, route + '.html'))));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await prepareStaticRoutes();
  console.log('Static Angular entry points: ' + publicRoutes.join(', '));
}
