import { createReadStream, createWriteStream } from 'node:fs';
import { copyFile, mkdir, stat, access, cp, unlink, writeFile, readdir } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, 'Build');
const output = path.join(root, 'public', 'Build');
await mkdir(output, { recursive: true });

// Keep each deployable file below GitHub's 100 MB file limit.
const dataFile = path.join(source, 'rumah-bolon-export.data');
const dataSize = (await stat(dataFile)).size;
const chunkSize = 64 * 1024 * 1024;
const chunks = [];
for (let start = 0, index = 0; start < dataSize; start += chunkSize, index++) {
  const name = `rumah-bolon-export.part-${index}.data.gz`;
  const destination = path.join(output, name);
  await pipeline(createReadStream(dataFile, { start, end: Math.min(start + chunkSize, dataSize) - 1 }), createGzip({ level: 9 }), createWriteStream(destination));
  chunks.push(name);
  console.log(`${name}: ${((await stat(destination)).size / 1e6).toFixed(2)} MB`);
}
await writeFile(path.join(output, 'data-manifest.json'), JSON.stringify({ chunks, size: dataSize }));
for (const name of await readdir(output)) {
  if (/^rumah-bolon-export\.part-\d+\.data\.gz$/.test(name) && !chunks.includes(name)) {
    await unlink(path.join(output, name));
  }
}
await unlink(path.join(output, 'rumah-bolon-export.data.gz')).catch(error => {
  if (error.code !== 'ENOENT') throw error;
});

for (const extension of ['framework.js', 'wasm']) {
  const name = `rumah-bolon-export.${extension}`;
  const destination = path.join(output, `${name}.gz`);
  await pipeline(createReadStream(path.join(source, name)), createGzip({ level: 9 }), createWriteStream(destination));
  console.log(`${name}.gz: ${((await stat(destination)).size / 1e6).toFixed(2)} MB`);
}
await copyFile(path.join(source, 'rumah-bolon-export.loader.js'), path.join(output, 'rumah-bolon-export.loader.js'));
try {
  await access(path.join(root, 'StreamingAssets'));
  await cp(path.join(root, 'StreamingAssets'), path.join(root, 'public', 'StreamingAssets'), { recursive: true });
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
console.log('Ready to deploy. Compressed assets are included in public/.');
