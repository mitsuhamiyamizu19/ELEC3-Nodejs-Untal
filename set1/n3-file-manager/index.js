const fs = require('node:fs');
const path = require('node:path');

const filesDirectory = path.join(__dirname, 'files');
const starterFiles = {
  'welcome.txt': 'Welcome to the N3 file manager.\n',
  'notes.txt': 'This file can be read and updated.\n',
  'tasks.txt': 'Create, read, update, delete, and list files.\n',
};

function ensureStarterFiles() {
  fs.mkdirSync(filesDirectory, { recursive: true });
  for (const [fileName, content] of Object.entries(starterFiles)) {
    const filePath = path.join(filesDirectory, fileName);
    if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, content, 'utf8');
  }
}

function resolveFile(fileName) {
  if (!fileName || path.basename(fileName) !== fileName) {
    throw new Error('Provide a file name, not a path.');
  }
  return path.join(filesDirectory, fileName);
}

function listFiles() {
  const names = fs.readdirSync(filesDirectory).filter((name) => fs.statSync(path.join(filesDirectory, name)).isFile());
  if (names.length === 0) {
    console.log('No files found.');
    return;
  }
  for (const name of names) {
    const filePath = path.join(filesDirectory, name);
    console.log(`Path: ${filePath}`);
    console.log(`Name: ${path.basename(filePath)}`);
    console.log(`Extension: ${path.extname(filePath) || '(none)'}`);
    console.log(`Contents: ${fs.readFileSync(filePath, 'utf8')}`);
    console.log('---');
  }
}

function run() {
  ensureStarterFiles();
  const [command, fileName, ...textParts] = process.argv.slice(2);
  if (!command) throw new Error('Usage: node index.js <create|read|update|delete|list> [file] [text]');
  if (command === 'list') return listFiles();

  const filePath = resolveFile(fileName);
  if (command === 'create') {
    fs.writeFileSync(filePath, textParts.join(' '), 'utf8');
    console.log(`Created ${fileName}`);
  } else if (command === 'read') {
    console.log(fs.readFileSync(filePath, 'utf8'));
  } else if (command === 'update') {
    fs.appendFileSync(filePath, textParts.join(' '), 'utf8');
    console.log(`Updated ${fileName}`);
  } else if (command === 'delete') {
    fs.unlinkSync(filePath);
    console.log(`Deleted ${fileName}`);
  } else {
    throw new Error(`Unknown command: ${command}`);
  }
}

try {
  run();
} catch (error) {
  const missingFile = error.code === 'ENOENT';
  console.error(missingFile ? 'Error: file does not exist.' : `Error: ${error.message}`);
  process.exitCode = 1;
}