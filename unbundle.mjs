#!/usr/bin/env node
// Unbundle a Claude artifact "standalone" HTML file into a normal folder of
// html/css/js/font/image files. Reverses the loader at the top of the bundle:
// reads the manifest (base64+gzip blobs), the ext_resources (id → uuid map),
// and the template (the real HTML with UUIDs as placeholders), writes each
// asset to disk under a stable filename, and rewrites the template to point
// at those files.
//
// Usage: node unbundle.mjs <input.html> <out-dir>

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join, dirname } from 'node:path';

const [, , inputPath, outDir] = process.argv;
if (!inputPath || !outDir) {
  console.error('usage: node unbundle.mjs <input.html> <out-dir>');
  process.exit(1);
}

const html = readFileSync(inputPath, 'utf8');

// Each bundler script has a unique type=, and its inner JSON escapes any
// literal </script> as </script>, so a plain non-greedy match is safe.
function pull(type) {
  const re = new RegExp(
    `<script[^>]*type=["']__bundler/${type}["'][^>]*>([\\s\\S]*?)</script>`,
    'i',
  );
  const m = html.match(re);
  if (!m) throw new Error(`missing __bundler/${type} block`);
  return JSON.parse(m[1]);
}

const manifest = pull('manifest');
const extResources = pull('ext_resources');
let template = pull('template');

const mimeToExt = {
  'image/svg+xml': 'svg',
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'font/woff2': 'woff2',
  'font/woff': 'woff',
  'font/ttf': 'ttf',
  'font/otf': 'otf',
  'application/font-woff2': 'woff2',
  'application/font-woff': 'woff',
  'application/x-font-ttf': 'ttf',
  'application/x-font-otf': 'otf',
  'text/css': 'css',
  'text/javascript': 'js',
  'application/javascript': 'js',
  'text/babel': 'jsx',
  'text/jsx': 'jsx',
  'text/html': 'html',
  'application/json': 'json',
};

// Friendly subdirectory per kind so the unpacked tree is readable.
function subdir(mime) {
  if (mime.startsWith('image/')) return 'images';
  if (mime.startsWith('font/') || mime.includes('font')) return 'fonts';
  if (mime === 'text/css') return 'css';
  if (mime === 'text/babel' || mime === 'text/jsx') return 'js';
  if (mime.includes('javascript')) return 'js';
  return 'assets';
}

const idByUuid = Object.fromEntries(extResources.map((e) => [e.uuid, e.id]));

mkdirSync(outDir, { recursive: true });

const uuidToPath = {};
const counters = {};

for (const [uuid, entry] of Object.entries(manifest)) {
  const mime = entry.mime || 'application/octet-stream';
  const ext = mimeToExt[mime] || 'bin';
  const dir = subdir(mime);

  // Prefer the named id from ext_resources when one exists; otherwise number
  // the file within its kind so the folder is browsable. Short UUID prefix
  // keeps names unique without dragging the full 36 chars around.
  let name;
  if (idByUuid[uuid]) {
    name = `${idByUuid[uuid]}.${ext}`;
  } else {
    counters[dir] = (counters[dir] || 0) + 1;
    name = `${dir.replace(/s$/, '')}-${String(counters[dir]).padStart(2, '0')}-${uuid.slice(0, 8)}.${ext}`;
  }

  const relPath = `${dir}/${name}`;
  const absPath = join(outDir, relPath);
  mkdirSync(dirname(absPath), { recursive: true });

  let bytes = Buffer.from(entry.data, 'base64');
  if (entry.compressed) bytes = gunzipSync(bytes);
  writeFileSync(absPath, bytes);

  uuidToPath[uuid] = relPath;
}

// Rewrite every UUID reference in the template. Straight string-replace is
// what the loader does in-browser; UUIDs don't collide with anything else.
for (const [uuid, path] of Object.entries(uuidToPath)) {
  template = template.split(uuid).join(path);
}

// SRI hashes were computed against the original CDN bytes; once we rewrite
// to local relative paths the integrity attribute would block the fetch.
// crossorigin is meaningless for same-origin local files. Strip both.
template = template
  .replace(/\s+integrity="[^"]*"/gi, '')
  .replace(/\s+crossorigin="[^"]*"/gi, '');

writeFileSync(join(outDir, 'index.html'), template);

const assetCount = Object.keys(uuidToPath).length;
console.log(`unpacked ${assetCount} assets → ${outDir}/`);
console.log(`  entry: ${outDir}/index.html`);
