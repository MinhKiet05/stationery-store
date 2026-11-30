import { readFile, writeFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';

const root = new URL('../', import.meta.url);
const databasePassword = randomBytes(24).toString('base64url');
const jwtSecret = randomBytes(32).toString('base64');
for (const [example, destination] of [
  ['backend/.env.example', 'backend/.env'],
  ['frontend/.env.example', 'frontend/.env.local'],
]) {
  const content = (await readFile(new URL(example, root), 'utf8'))
    .replaceAll('REPLACE_WITH_LOCAL_DATABASE_PASSWORD', databasePassword)
    .replaceAll('REPLACE_WITH_RANDOM_BASE64_OF_AT_LEAST_32_BYTES', jwtSecret);
  try {
    await writeFile(new URL(destination, root), content, { flag: 'wx' });
    console.log(`Created ${destination}`);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    console.log(`Preserved existing ${destination}; check that it points to your local database.`);
  }
}
