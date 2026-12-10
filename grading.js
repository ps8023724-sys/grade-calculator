// Pure grading logic (no file access), so it is easy to test and reuse.

function letterGrade(avg) {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}

function validateStudent(s, index) {
  const label = s && typeof s.name === 'string' ? s.name : `student #${index + 1}`;
  if (!s || typeof s.name !== 'string' || s.name.trim() === '') {
    throw new Error(`Student #${index + 1} has no valid "name".`);
  }
  if (!Array.isArray(s.scores) || s.scores.length === 0) {
    throw new Error(`${label} needs a non-empty "scores" array.`);
  }
  s.scores.forEach((n) => {
    if (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > 100) {
      throw new Error(`${label} has an invalid score: ${JSON.stringify(n)} (must be a number from 0 to 100).`);
    }
  });
}

function calculate(students) {
  if (!Array.isArray(students) || students.length === 0) {
    throw new Error('students.json must contain a non-empty array.');
  }
  // Validate everyone first, so a bad record never produces a half-written result
  students.forEach(validateStudent);

  return students.map((s) => {
    const sum = s.scores.reduce((a, b) => a + b, 0);
    const average = Math.round((sum / s.scores.length) * 100) / 100;
    // Grade from the exact average, so 89.99 is a B and never rounds up to an A
    return { name: s.name, scores: s.scores, average, grade: letterGrade(sum / s.scores.length) };
  });
}

function classAverage(results) {
  const total = results.reduce((a, r) => a + r.average, 0);
  return Math.round((total / results.length) * 100) / 100;
}

module.exports = { letterGrade, calculate, classAverage };