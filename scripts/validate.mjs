#!/usr/bin/env node
/**
 * Zero-dependency dataset integrity validator.
 * Verifies JSON structure, unique IDs, required fields, and JSON/CSV row-count parity.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const FILES = [
  {
    "json": "data/yarn-lines.json",
    "csv": "data/yarn-lines.csv",
    "idField": "id",
    "minRows": 20,
    "requiredFields": [
      "brand",
      "name",
      "weightClass",
      "skeinWeightG",
      "skeinLengthM"
    ]
  },
  {
    "json": "data/calibrated-color-samples.json",
    "csv": "data/calibrated-color-samples.csv",
    "idField": "id",
    "minRows": 200,
    "requiredFields": [
      "lineId",
      "shadeCode",
      "shadeName",
      "hex"
    ]
  }
];

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch !== '\r') {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

let passed = 0;
for (const spec of FILES) {
  const jsonPath = path.join(ROOT, spec.json);
  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  if (!Array.isArray(raw.records)) {
    throw new Error(`${spec.json}: missing top-level records array`);
  }
  if (raw.recordCount !== raw.records.length) {
    throw new Error(`${spec.json}: recordCount (${raw.recordCount}) != records.length (${raw.records.length})`);
  }
  if (raw.records.length < spec.minRows) {
    throw new Error(`${spec.json}: expected >= ${spec.minRows} rows, got ${raw.records.length}`);
  }
  if (spec.idField) {
    const seen = new Set();
    for (const rec of raw.records) {
      const id = rec[spec.idField];
      if (!id) throw new Error(`${spec.json}: missing ${spec.idField}`);
      if (seen.has(id)) throw new Error(`${spec.json}: duplicate ${spec.idField} "${id}"`);
      seen.add(id);
      for (const req of spec.requiredFields || []) {
        if (rec[req] === undefined || rec[req] === null || rec[req] === '') {
          throw new Error(`${spec.json}: record "${id}" missing required field "${req}"`);
        }
      }
    }
  }
  if (spec.csv) {
    const csvPath = path.join(ROOT, spec.csv);
    const csvRows = parseCsvRows(fs.readFileSync(csvPath, 'utf8'));
    const dataRows = csvRows.length - 1;
    if (dataRows !== raw.records.length) {
      throw new Error(`${spec.csv}: CSV row count (${dataRows}) != JSON record count (${raw.records.length})`);
    }
  }
  console.log(`[OK] ${spec.json} (${raw.records.length} records verified)`);
  passed += 1;
}
console.log(`All ${passed} dataset checks passed.`);
