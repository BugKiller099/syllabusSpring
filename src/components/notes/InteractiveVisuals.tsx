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

export function InteractiveCommunicationModels() {
  const [mode, setMode] = useState<'linear' | 'circular' | 'ecological'>('linear');
  const models = {
    linear: {
      title: 'Linear Models (Aristotle, Lasswell 1948, Shannon-Weaver 1949, Berlo SMCR)',
      flow: ['Sender / Source', 'Encoder', 'Channel (+ Noise)', 'Decoder', 'Receiver'],
      keyNote: 'One-way transmission. Shannon & Weaver formally introduced Channel Noise; Lasswell asked "Who says What in Which Channel to Whom with What Effect?".',
    },
    circular: {
      title: 'Interactive / Circular Model (Osgood & Schramm 1954)',
      flow: ['Participant A (Encode/Interpret/Decode)', 'Message + Feedback Loop', 'Participant B (Encode/Interpret/Decode)'],
      keyNote: 'Shared Field of Experience replaces passive reception—every listener also encodes feedback continuously.',
    },
    ecological: {
      title: 'Ecological & Gatekeeping Model (Westley & MacLean 1957)',
      flow: ['Environmental Events (X1..Xn)', 'Advocate (A) -> Gatekeeper/Channel (C)', 'Audience (B) Feedback'],
      keyNote: 'Explains how Mass Media editors/gatekeepers filter and shape multi-source events before reaching audiences.',
    },
  };
  const current = models[mode];

  return (
    <Card className="border-sky-200 bg-gradient-to-br from-sky-50/40 to-white">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">Interactive Communication Model Switcher</CardTitle>
          <div className="flex gap-1">
            {([
              { id: 'linear', label: 'Linear (1949)' },
              { id: 'circular', label: 'Circular (1954)' },
              { id: 'ecological', label: 'Gatekeeping (1957)' },
            ] as const).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-semibold border',
                  mode === m.id ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-700 border-slate-200'
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-xs font-bold text-slate-900">{current.title}</div>
        <div className="flex flex-wrap items-center gap-2">
          {current.flow.map((node, i) => (
            <React.Fragment key={node}>
              <span className="rounded-lg bg-white border border-sky-200 px-2.5 py-1.5 text-xs font-semibold text-sky-900 shadow-2xs">
                {node}
              </span>
              {i < current.flow.length - 1 && <span className="text-sky-600 font-bold">→</span>}
            </React.Fragment>
          ))}
        </div>
        <p className="text-xs text-slate-600">{current.keyNote}</p>
      </CardContent>
    </Card>
  );
}

export function InteractiveDiDrill() {
  const [oldVal, setOldVal] = useState(80);
  const [newVal, setNewVal] = useState(120);
  const pctChange = oldVal > 0 ? (((newVal - oldVal) / oldVal) * 100).toFixed(1) : '0.0';
  const wrongReverse = newVal > 0 ? (((newVal - oldVal) / newVal) * 100).toFixed(1) : '0.0';

  return (
    <Card className="border-amber-200 bg-gradient-to-br from-amber-50/40 to-white">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">DI Percentage Change vs Base-Year Trap Explorer</CardTitle>
          <Badge variant="outline" className="text-amber-800 bg-amber-50 border-amber-200">
            Mental Math Guard
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-xs">
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 block">Base Year Value</span>
            <input
              type="number"
              value={oldVal}
              onChange={(e) => setOldVal(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
            />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 block">Target Year Value</span>
            <input
              type="number"
              value={newVal}
              onChange={(e) => setNewVal(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
            />
          </label>
        </div>
        <div className="rounded-lg bg-white border border-slate-200 p-3 space-y-1 font-mono">
          <div className="text-emerald-700 font-bold">
            Correct % Growth = ({newVal} − {oldVal}) / {oldVal} × 100 = {pctChange}%
          </div>
          <div className="text-rose-600">
            Common NTA Trap (wrong base {newVal}): {wrongReverse}%
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

