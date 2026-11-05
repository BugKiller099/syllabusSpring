'use client';

import React, { useState } from 'react';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  FileText,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export function ImportsClient() {
  const [fileSelected, setFileSelected] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [importSummary, setImportSummary] = useState<{
    total: number;
    parsed: number;
    duplicates: number;
    queued: number;
  } | null>(null);

  const handleSimulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileSelected(e.target.files[0].name);
      setImportSummary(null);
    }
  };

  const handleProcessImport = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setImportSummary({
        total: 25,
        parsed: 24,
        duplicates: 1,
        queued: 23,
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="bg-emerald-50 text-emerald-800 border-emerald-200">
          Bulk Ingestion
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
          Content & Question Bank Import
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
          Import authorized question collections from CSV or Excel files. Extracted records undergo duplicate detection and are staged into the review queue.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Upload Source File</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center space-y-3 hover:border-blue-400 transition-colors">
                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <div>
                  <label htmlFor="file-upload" className="cursor-pointer font-semibold text-blue-600 hover:underline text-sm">
                    Upload CSV or XLSX file
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleSimulateUpload}
                    className="sr-only"
                  />
                  <p className="text-xs text-slate-400 mt-1">
                    Accepts .csv, .xlsx formats up to 25MB
                  </p>
                </div>

                {fileSelected && (
                  <div className="rounded-lg bg-slate-100 p-2 text-xs font-medium text-slate-800 flex items-center justify-center gap-2">
                    <FileText className="h-4 w-4 text-emerald-600" />
                    <span>Selected: {fileSelected}</span>
                  </div>
                )}
              </div>

              {fileSelected && (
                <div className="flex justify-end">
                  <Button
                    onClick={handleProcessImport}
                    disabled={isProcessing}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
                  >
                    {isProcessing ? 'Validating Records...' : 'Start Extraction & Mapping'}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Import Summary Results */}
          {importSummary && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Import Analysis Complete</span>
              </div>

              <div className="grid grid-cols-4 gap-3 text-center text-xs">
                <div className="rounded-lg bg-white p-3 border border-emerald-100">
                  <div className="text-slate-500">Total Rows</div>
                  <div className="text-lg font-bold text-slate-900 mt-1">{importSummary.total}</div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-emerald-100">
                  <div className="text-emerald-700">Valid Questions</div>
                  <div className="text-lg font-bold text-emerald-700 mt-1">{importSummary.parsed}</div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-emerald-100">
                  <div className="text-amber-700">Duplicate Flagged</div>
                  <div className="text-lg font-bold text-amber-700 mt-1">{importSummary.duplicates}</div>
                </div>
                <div className="rounded-lg bg-white p-3 border border-emerald-100">
                  <div className="text-blue-700">Staged to Queue</div>
                  <div className="text-lg font-bold text-blue-700 mt-1">{importSummary.queued}</div>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                23 valid records have been staged in the <strong>Review Queue</strong> with provenance details preserved. None are published to students yet.
              </p>
            </div>
          )}
        </div>

        {/* Requirements & Formatting Guide */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Standard CSV Schema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-slate-600">
              <p>Your CSV should include the following header columns:</p>
              <ul className="list-disc pl-4 space-y-1 font-mono text-[11px] text-slate-700">
                <li>question_text</li>
                <li>option_a, option_b, option_c, option_d</li>
                <li>correct_key (A, B, C, D)</li>
                <li>origin (authentic_pyq / pyq_style)</li>
                <li>exam_name, year, q_num</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

