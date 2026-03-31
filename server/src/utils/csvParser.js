import Papa from 'papaparse';

const REQUIRED_COLUMNS = ['display_name', 'class_id'];

export function parseStudentCSV(buffer) {
  const text = buffer.toString('utf8');
  const result = Papa.parse(text, {
    header: true,
    skipEmptyLines: true,
    transformHeader: h => h.trim().toLowerCase(),
  });

  // Validate columns
  const headers = result.meta.fields || [];
  for (const col of REQUIRED_COLUMNS) {
    if (!headers.includes(col)) {
      throw Object.assign(
        new Error(`CSV missing required column: ${col}`),
        { status: 400, code: 'INVALID_CSV' }
      );
    }
  }

  const rows = [];
  const errors = [];

  result.data.forEach((row, index) => {
    const rowNum = index + 2; // 1-based + header row
    const displayName = row.display_name?.trim();
    const classId = row.class_id?.trim();

    if (!displayName) {
      errors.push({ row: rowNum, reason: 'display_name is empty' });
      return;
    }
    if (!classId || isNaN(Number(classId))) {
      errors.push({ row: rowNum, reason: 'class_id is missing or not a number' });
      return;
    }

    rows.push({ displayName, classId: Number(classId) });
  });

  return { rows, errors };
}
