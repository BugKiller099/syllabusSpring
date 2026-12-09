#!/usr/bin/env node
/**
 * Track A Cleaner CLI: Parses & sanitizes UGC NET Paper 1 PYQ PDFs or text exports
 * into pending_review JSON ready for Admin Review Queue or CSV/JSON upload.
 *
 * Usage:
 *   node scripts/clean-ugc-pyqs.mjs --input <path.pdf|path.txt> --out <out.json>
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import {
  stripCoachingArtifacts,
  parseSanitizedPyqBlocks,
  detectContentFlags,
} from '../src/lib/services/pdfSanitizerCore.mjs';

const require = createRequire(import.meta.url);

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[k] = v;
    }
  }
  return args;
}

async function extractText(inputPath) {
  const ext = path.extname(inputPath).toLowerCase();
  if (ext === '.pdf') {
    const { PDFParse } = require('pdf-parse');
    const buf = fs.readFileSync(inputPath);
    const parser = new PDFParse({ data: buf });
    const parsed = await parser.getText();
    return parsed?.text || '';
  }
  return fs.readFileSync(inputPath, 'utf8');
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.input) {
    console.error('Usage: node scripts/clean-ugc-pyqs.mjs --input <file.pdf|file.txt> [--out <cleaned.json>]');
    process.exit(1);
  }

  const inputPath = path.resolve(args.input);
  if (!fs.existsSync(inputPath)) {
    console.error(`Input file not found: ${inputPath}`);
    process.exit(1);
  }

  const rawText = await extractText(inputPath);
  const cleanedText = stripCoachingArtifacts(rawText);
  const candidates = parseSanitizedPyqBlocks(cleanedText, {
    examName: args.exam || 'UGC NET Paper 1',
    defaultYear: Number(args.year || 2024),
  });

  const flagged = candidates.filter((c) => c.needsManualMathCheck).length;
  const unitSummary = candidates.reduce((acc, c) => {
    acc[c.unitSlug] = (acc[c.unitSlug] || 0) + 1;
    return acc;
  }, {});

  const payload = {
    sourceFile: path.basename(inputPath),
    generatedAt: new Date().toISOString(),
    stats: {
      rawChars: rawText.length,
      cleanedChars: cleanedText.length,
      totalParsedQuestions: candidates.length,
      flaggedForManualCheck: flagged,
      globalTextFlags: detectContentFlags(cleanedText),
      byUnit: unitSummary,
    },
    candidates,
  };

  if (args.out) {
    const outPath = path.resolve(args.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(payload, null, 2), 'utf8');
    console.log(`Wrote ${candidates.length} pending_review candidates to ${outPath}`);
  } else {
    console.log(JSON.stringify(payload.stats, null, 2));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
