import fs from 'fs';

const content = fs.readFileSync('src/lib/services/mockData.ts', 'utf8');

// Count source titles
const titleRegex = /"source_title":\s*"([^"]+)"/g;
let match;
const titles = {};
while ((match = titleRegex.exec(content)) !== null) {
  titles[match[1]] = (titles[match[1]] || 0) + 1;
}

// Count years
const yearRegex = /"year":\s*(\d+)/g;
const years = {};
while ((match = yearRegex.exec(content)) !== null) {
  years[match[1]] = (years[match[1]] || 0) + 1;
}

console.log('=== SOURCE TITLES ===');
console.log(JSON.stringify(titles, null, 2));

console.log('\n=== YEARS ===');
console.log(JSON.stringify(years, null, 2));

