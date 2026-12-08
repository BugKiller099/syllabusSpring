#!/usr/bin/env node
/**
 * Track B Inventory & Hygiene CLI for NETJRF Short Notes:
 * - Detects byte-identical duplicate PDFs by MD5 hash
 * - Checks Devanagari / OCR / Watermark corruption risk
 * - Outputs a structured copyright-safe topic checklist JSON
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { detectContentFlags } from '../src/lib/services/pdfSanitizerCore.mjs';

const require = createRequire(import.meta.url);

const UNIT_MAP = {
  'TEACHING APTITUDE NEW.pdf': { unit: 'Unit I: Teaching Aptitude', slug: 'ugc-unit-1-teaching', format: 'raster_bilingual' },
  'REASERCH APTITUDE NEW.pdf': { unit: 'Unit II: Research Aptitude', slug: 'ugc-unit-2-research', format: 'raster_bilingual' },
  'COMMUNICATION NEW.pdf': { unit: 'Unit IV: Communication', slug: 'ugc-unit-4-communication', format: 'raster_bilingual' },
  'Logical Reasoning.pdf': { unit: 'Unit VI: Logical Reasoning', slug: 'ugc-unit-6-logic', format: 'ocr_text_garbled_hi' },
  'INFORMATION AND COMMUNICATION TECHNOLOGY.pdf': { unit: 'Unit VIII: ICT', slug: 'ugc-unit-8-ict', format: 'raster_bilingual' },
  'People and Environment.pdf': { unit: 'Unit IX: People, Development & Environment', slug: 'ugc-unit-9-environment', format: 'ocr_text_garbled_hi' },
  'People and Environment (1).pdf': { unit: 'Unit IX: People, Development & Environment', slug: 'ugc-unit-9-environment', format: 'native_en_corrupted_hi_font' },
  'People and Environment (2).pdf': { unit: 'Unit IX: People, Development & Environment', slug: 'ugc-unit-9-environment', format: 'native_en_corrupted_hi_font' },
  'HIGHER EDUCATION NEW.pdf': { unit: 'Unit X: Higher Education System', slug: 'ugc-unit-10-higher-ed', format: 'raster_bilingual' },
};

async function runAudit() {
  const dir = path.resolve('NETJRF');
  if (!fs.existsSync(dir)) {
    console.error('NETJRF directory not found at', dir);
    process.exit(1);
  }

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.pdf'));
  const seenHashes = new Map();
  const report = [];

  for (const name of files) {
    const fullPath = path.join(dir, name);
    const buf = fs.readFileSync(fullPath);
    const md5 = crypto.createHash('md5').update(buf).digest('hex');
    const duplicateOf = seenHashes.get(md5) || null;
    if (!duplicateOf) seenHashes.set(md5, name);

    let textFlags = [];
    let hasKumarWatermark = false;
    try {
      const { PDFParse } = require('pdf-parse');
      const parser = new PDFParse({ data: buf });
      const parsed = await parser.getText();
      const text = parsed?.text || '';
      hasKumarWatermark = /Kumar\s+Educat[il]on/i.test(text);
      textFlags = detectContentFlags(text);
    } catch {
      // ignore extraction issues on image PDFs
    }

    report.push({
      fileName: name,
      sizeBytes: buf.length,
      md5,
      duplicateOf,
      unitMeta: UNIT_MAP[name] || { unit: 'Unmapped', slug: 'unknown', format: 'unknown' },
      watermarkRisk: hasKumarWatermark || (UNIT_MAP[name]?.format === 'raster_bilingual'),
      contentFlags: textFlags,
      publishAllowedVerbatim: false,
    });
  }

  const missingUnits = [
    'Unit III: Comprehension (Practice passage engine needed)',
    'Unit V: Mathematical Reasoning & Aptitude (Interactive solver drills needed)',
    'Unit VII: Data Interpretation (Recharts table/chart drills needed)',
  ];

  const output = {
    auditedAt: new Date().toISOString(),
    filesCount: report.length,
    duplicatesCount: report.filter((r) => r.duplicateOf !== null).length,
    missingUnits,
    files: report,
  };

  console.log(JSON.stringify(output, null, 2));
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
