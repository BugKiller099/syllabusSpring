'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type TruthValue = 'T' | 'F';
type CatType = 'A' | 'E' | 'I' | 'O';

export function InteractiveSquareOfOpposition() {
  const [selected, setSelected] = useState<{ type: CatType; value: TruthValue }>({
    type: 'A',
    value: 'T',
  });

  const deductions = React.useMemo(() => {
    const res: Record<CatType, string> = {
      A: 'Undetermined',
      E: 'Undetermined',
      I: 'Undetermined',
      O: 'Undetermined',
    };
    const { type, value } = selected;
    res[type] = value === 'T' ? 'TRUE' : 'FALSE';

    if (type === 'A' && value === 'T') {
      res.O = 'FALSE (Contradictory)';
      res.E = 'FALSE (Contrary)';
      res.I = 'TRUE (Subaltern)';
    } else if (type === 'A' && value === 'F') {
      res.O = 'TRUE (Contradictory)';
      res.E = 'Undetermined';
      res.I = 'Undetermined';
    } else if (type === 'E' && value === 'T') {
      res.I = 'FALSE (Contradictory)';
      res.A = 'FALSE (Contrary)';
      res.O = 'TRUE (Subaltern)';
    } else if (type === 'E' && value === 'F') {
      res.I = 'TRUE (Contradictory)';
    } else if (type === 'I' && value === 'T') {
      res.E = 'FALSE (Contradictory)';
    } else if (type === 'I' && value === 'F') {
      res.E = 'TRUE (Contradictory)';
      res.O = 'TRUE (Subcontrary)';
      res.A = 'FALSE (Superaltern)';
    } else if (type === 'O' && value === 'T') {
      res.A = 'FALSE (Contradictory)';
    } else if (type === 'O' && value === 'F') {
      res.A = 'TRUE (Contradictory)';
      res.I = 'TRUE (Subcontrary)';
      res.E = 'FALSE (Superaltern)';
    }
    return res;
  }, [selected]);

  const boxes: Array<{ type: CatType; label: string; example: string }> = [
    { type: 'A', label: 'A — Universal Affirmative', example: 'All S are P' },
    { type: 'E', label: 'E — Universal Negative', example: 'No S are P' },
    { type: 'I', label: 'I — Particular Affirmative', example: 'Some S are P' },
    { type: 'O', label: 'O — Particular Negative', example: 'Some S are not P' },
  ];

  return (
    <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50/40 to-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">Interactive Classical Square of Opposition</CardTitle>
          <Badge variant="outline" className="text-indigo-700 border-indigo-200 bg-indigo-50">
            Click T or F to deduce
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {boxes.map((b) => {
            const isSelected = selected.type === b.type;
            return (
              <div
                key={b.type}
                className={cn(
                  'rounded-xl border p-3.5 transition-all',
                  isSelected ? 'border-indigo-500 bg-white shadow-sm' : 'border-slate-200 bg-white/80'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-slate-900">{b.label}</div>
                    <div className="text-[11px] text-slate-500">{b.example}</div>
                  </div>
                  <div className="flex gap-1">
                    {(['T', 'F'] as TruthValue[]).map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setSelected({ type: b.type, value: val })}
                        className={cn(
                          'px-2 py-1 rounded text-xs font-bold border',
                          isSelected && selected.value === val
                            ? val === 'T'
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-600 text-white border-rose-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        )}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-2.5 text-xs font-semibold text-indigo-700">
                  Status: {deductions[b.type]}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-slate-600">
          <strong>Exam Trap:</strong> Statements like <em>&quot;All children are not greedy&quot;</em> map to{' '}
          <strong>O (Some S are not P)</strong>, never E!
        </p>
      </CardContent>
    </Card>
  );
}

export function InteractiveBaseConverter() {
  const [decimalInput, setDecimalInput] = useState('30.125');
  const [base, setBase] = useState<2 | 4 | 8 | 16>(4);

  const num = Number(decimalInput);
  const isValid = Number.isFinite(num) && num >= 0 && num < 100000;

  const { converted, steps } = React.useMemo(() => {
    if (!isValid) return { converted: 'Invalid input', steps: [] as string[] };
    const intPart = Math.floor(num);
    let fracPart = Number((num - intPart).toFixed(6));
    const intStr = intPart.toString(base).toUpperCase();

    const stepLines: string[] = [`Integer ${intPart} in Base ${base} = (${intStr})_${base}`];
    if (fracPart === 0) {
      return { converted: `(${intStr})_${base}`, steps: stepLines };
    }

    let fracDigits = '';
    for (let i = 0; i < 6 && fracPart > 1e-7; i++) {
      const prod = fracPart * base;
      const carry = Math.floor(prod + 1e-9);
      fracDigits += carry.toString(base).toUpperCase();
      stepLines.push(`${fracPart.toFixed(4)} × ${base} = ${prod.toFixed(4)} → carry ${carry.toString(base).toUpperCase()}`);
      fracPart = Number((prod - carry).toFixed(6));
    }

    return {
      converted: `(${intStr}.${fracDigits})_${base}`,
      steps: stepLines,
    };
  }, [isValid, num, base]);

  return (
    <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50/40 to-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">Verified Decimal ↔ Base {base} Converter</CardTitle>
          <Badge variant="outline" className="text-emerald-700 border-emerald-200 bg-emerald-50">
            Fractional Stepper
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={decimalInput}
            onChange={(e) => setDecimalInput(e.target.value)}
            aria-label="Decimal number"
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono w-36"
          />
          <div className="flex gap-1.5">
            {([2, 4, 8, 16] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBase(b)}
                className={cn(
                  'px-2.5 py-1.5 rounded-lg text-xs font-bold border',
                  base === b ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200'
                )}
              >
                Base {b}
              </button>
            ))}
          </div>
          <div className="ml-auto text-sm font-bold font-mono text-emerald-800">{converted}</div>
        </div>
        <ul className="space-y-1 text-xs font-mono text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
          {steps.map((s, idx) => (
            <li key={idx}>{s}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
