// rename-to-tm-chatbot.js
const fs = require('fs');
const path = require('path');

const REPO_ROOT = process.cwd();
const search = /TM CHATBOT/g;
const searchSlug = /tm-chatbot/g;
const replace = 'TM CHATBOT';
const replaceSlug = 'tm-chatbot';

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['.git', 'node_modules', '.next', 'out'].includes(e.name)) continue;
      walk(full);
    } else {
      const ext = path.extname(e.name).toLowerCase();
      // only process text-like files
      if (!['.png', '.jpg', '.jpeg', '.gif', '.ico', '.wasm', '.woff', '.woff2', '.ttf'].includes(ext)) {
        try {
          let s = fs.readFileSync(full, 'utf8');
          let changed = false;
          if (search.test(s)) { s = s.replace(search, replace); changed = true; }
          if (searchSlug.test(s)) { s = s.replace(searchSlug, replaceSlug); changed = true; }
          if (changed) fs.writeFileSync(full, s, 'utf8');
        } catch (err) {
          // ignore binary files or permission errors
        }
      }
    }
  }
}

console.log('Starting rename (this may take a moment) ...');
walk(REPO_ROOT);
console.log('Done. Please check files and commit changes.');
