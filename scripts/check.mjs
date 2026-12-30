// Checks a build: every link and picture inside the site exists, every #part of
// a page too, and every page has one h1 and pictures with a description.
//   node scripts/check.mjs public https://example.com/base/
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const [dir = 'public', address = ''] = process.argv.slice(2);
const base = new URL(address, 'http://localhost/').pathname.replace(/\/*$/, '/');
const files = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : p.endsWith('.html') ? [p] : []; });
const text = new Map(files(dir).map(f => [f, readFileSync(f, 'utf8')]));
const wrong = [];
for (const [file, html] of text) {
  if ((html.match(/<h1[ >]/g) || []).length !== 1) wrong.push(`${file}: needs exactly one h1`);
  for (const [img] of html.matchAll(/<img [^>]*>/g)) if (!/ alt[ =>]/.test(img)) wrong.push(`${file}: picture without alt`);
  const body = html.replace(/<pre[\s\S]*?<\/pre>/g, '');
  for (const [, , url] of body.matchAll(/ (href|src)="?([^" >]+)/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [path, part] = url.replace(/\?[^#]*/, '').split('#');
    let target = file;
    if (path) {
      if (!path.startsWith(base)) { wrong.push(`${file}: ${url} is outside ${base}`); continue; }
      target = join(dir, path.slice(base.length));
      if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
      if (!existsSync(target)) { wrong.push(`${file}: ${url} does not exist`); continue; }
    }
    if (part && !new RegExp(` id="?${part}[" >]`).test(text.get(target) || '')) wrong.push(`${file}: ${url} has no such part`);
  }
}
console.log(wrong.join('\n') || `${text.size} pages checked, all links work`);
process.exit(wrong.length ? 1 : 0);
