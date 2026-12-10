// Student Grade Calculator CLI
// Usage: node grades.js [input.json] [output.json]
const fs = require('fs');
const path = require('path');
const { calculate, classAverage } = require('./grading');

const inputFile = path.resolve(process.argv[2] || path.join(__dirname, 'students.json'));
const outputFile = path.resolve(process.argv[3] || path.join(__dirname, 'grades.json'));

function printTable(results) {
  const nameW = Math.max(7, ...results.map((r) => r.name.length));
  const line = (l, m, r) => l + '─'.repeat(nameW + 2) + m + '─'.repeat(9) + m + '─'.repeat(7) + r;
  const row = (a, b, c) => `│ ${a.padEnd(nameW)} │ ${b.padStart(7)} │ ${c.padStart(5)} │`;

  console.log(line('┌', '┬', '┐'));
  console.log(row('Student', 'Average', 'Grade'));
  console.log(line('├', '┼', '┤'));
  results.forEach((r) => console.log(row(r.name, r.average.toFixed(2), r.grade)));
  console.log(line('└', '┴', '┘'));
  console.log(`Class average: ${classAverage(results).toFixed(2)}`);
}

try {
  const raw = fs.readFileSync(inputFile, 'utf8');
  let students;
  try {
    students = JSON.parse(raw);
  } catch {
    throw new Error(`${path.basename(inputFile)} is not valid JSON.`);
  }

  const results = calculate(students);
  printTable(results);

  fs.writeFileSync(outputFile, JSON.stringify(results, null, 2) + '\n');
  console.log(`Saved results to ${path.basename(outputFile)}`);
} catch (err) {
  const message = err.code === 'ENOENT' ? `Could not find ${path.basename(inputFile)}.` : err.message;
  console.error(`Error: ${message}`);
  process.exit(1); // non-zero exit code = failure
}