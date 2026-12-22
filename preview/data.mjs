/** Splits the model data into small files for the preview. Runs after the preview build. */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
const CHUNKS = 6;
const chunkOf = (id) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % CHUNKS;
const models = JSON.parse(readFileSync('src/data/models.json', 'utf8'));
const lines = (rows) => `[\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n]\n`;
mkdirSync('preview/dist/daten', { recursive: true });
for (let n = 0; n < CHUNKS; n++) writeFileSync(`preview/dist/daten/modelle-${n}.json`, lines(models.filter((m) => chunkOf(m.id) === n)));
const photos = models.filter((m) => m.photo).map(({ id, name, photo }) => ({ id, name, photo })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
writeFileSync('preview/dist/daten/fotos.json', lines(photos));

// The preview has a limit on the number of files, so it uses one size of each photo and one font format.
for (const dir of ['fotos', 'assets', '.']) for (const f of readdirSync(`preview/dist/${dir}`)) if (/-klein\.webp$|\.woff$|^icon\.svg$/.test(f)) rmSync(`preview/dist/${dir}/${f}`);

// The draft page for a real business exists only in this private preview (see README.md).
if (existsSync('preview/partner-draft/partner.json')) cpSync('preview/partner-draft', 'preview/dist/partner', { recursive: true });
