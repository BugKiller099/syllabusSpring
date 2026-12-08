'use client';

import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle,
  FileCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Question, ErrorCategory } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MarkdownView } from '@/components/ui/markdown-view';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  mode?: 'study' | 'practice' | 'cbt' | 'review';
  selectedOptionKey?: string;
  onSelectOption?: (key: string) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (questionId: string) => void;
  onLogMistake?: (questionId: string, category: ErrorCategory, note: string) => void;
  showExplanationImmediately?: boolean;
  showHindi?: boolean;
}

export function QuestionCard({
  question,
  mode = 'study',
  selectedOptionKey: externalSelected,
  onSelectOption,
  isBookmarked = false,
  onToggleBookmark,
  onLogMistake,
  showExplanationImmediately = false,
  showHindi = true,
}: QuestionCardProps) {
  const [internalSelected, setInternalSelected] = useState<string | null>(null);
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const [showExplanation, setShowExplanation] = useState(showExplanationImmediately);
  const [showMistakeDialog, setShowMistakeDialog] = useState(false);
  const [errorCategory, setErrorCategory] = useState<ErrorCategory>('conceptual');
  const [personalNote, setPersonalNote] = useState('');
  const [mistakeSaved, setMistakeSaved] = useState(false);

  const selectedKey = externalSelected !== undefined ? externalSelected : internalSelected;

  const handleOptionClick = (key: string) => {
    if (mode === 'review') return;
    if (onSelectOption) {
      onSelectOption(key);
    } else {
      setInternalSelected(key);
      if (mode === 'practice') {
        setShowExplanation(true);
      }
    }
  };

  const handleBookmarkToggle = () => {
    setBookmarked(!bookmarked);
    onToggleBookmark?.(question.id);
  };

  const handleSaveMistake = () => {
    onLogMistake?.(question.id, errorCategory, personalNote);
    setMistakeSaved(true);
    setTimeout(() => setShowMistakeDialog(false), 800);
  };

  const correctOption = question.options?.find((o) => o.is_correct);
  const isSelectedCorrect = selectedKey && correctOption?.option_key === selectedKey;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      {/* Header: Origin Badge, Difficulty, Marks, Bookmark */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {question.question_origin === 'authentic_pyq' && (
            <Badge variant="authentic_pyq" className="flex items-center gap-1">
              <FileCheck className="h-3 w-3" />
              AUTHENTIC PYQ
            </Badge>
          )}
          {question.question_origin === 'pyq_style' && (
            <Badge variant="pyq_style">PYQ-STYLE PRACTICE</Badge>
          )}
          {question.question_origin === 'original_practice' && (
            <Badge variant="original_practice">ORIGINAL PRACTICE</Badge>
          )}

          <Badge variant={question.difficulty} className="capitalize text-xs">
            {question.difficulty}
          </Badge>

          {question.source && (
            <span className="text-xs text-slate-500 font-medium">
              {question.source.exam_name} {question.source.year} (Q#{question.source.original_question_number})
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
            +{question.marks} / -{question.negative_marks}
          </span>
          <button
            onClick={handleBookmarkToggle}
            className={cn(
              'p-1.5 rounded-lg border transition-colors',
              bookmarked
                ? 'bg-amber-50 border-amber-200 text-amber-600'
                : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            )}
            title={bookmarked ? 'Remove Bookmark' : 'Save Question'}
            aria-label="Bookmark Question"
          >
            <Bookmark className={cn('h-4 w-4', bookmarked && 'fill-current')} />
          </button>
        </div>
      </div>

      {/* Question Text */}
      <div className="space-y-2">
        <div className="text-base font-medium text-slate-900 leading-relaxed">
          {question.question_text}
        </div>
        {showHindi && question.question_text_hi && (
          <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2 text-sm text-slate-700 leading-relaxed">
            {question.question_text_hi}
          </div>
        )}
      </div>

      {/* MCQ Options List */}
      <div className="space-y-2.5 pt-1">
        {question.options?.map((option) => {
          const isChosen = selectedKey === option.option_key;
          const isCorrect = option.is_correct;

          // In practice/review mode, show correct/incorrect color coding after choice
          let optionStyles = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50';

          if (mode === 'cbt') {
            if (isChosen) {
              optionStyles = 'border-blue-600 bg-blue-50/80 text-blue-900 font-medium ring-1 ring-blue-600';
            }
          } else if (showExplanation || mode === 'review') {
            if (isCorrect) {
              optionStyles = 'border-emerald-500 bg-emerald-50/90 text-emerald-950 font-medium ring-1 ring-emerald-500';
            } else if (isChosen && !isCorrect) {
              optionStyles = 'border-rose-400 bg-rose-50/90 text-rose-950 ring-1 ring-rose-400';
            }
          } else if (isChosen) {
            optionStyles = 'border-blue-600 bg-blue-50/70 text-blue-950 font-medium';
          }

          return (
            <button
              key={option.id}
              onClick={() => handleOptionClick(option.option_key)}
              className={cn(
                'w-full flex items-start gap-3 rounded-lg border p-3.5 text-left text-sm transition-all cursor-pointer',
                optionStyles
              )}
            >
              <span
                className={cn(
                  'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold border transition-colors',
                  (showExplanation || mode === 'review') && isCorrect
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : (showExplanation || mode === 'review') && isChosen && !isCorrect
                      ? 'bg-rose-600 text-white border-rose-600'
                      : isChosen
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                )}
              >
                {option.option_key}
              </span>
              <span className="flex-1 leading-normal pt-0.5">
                <span className="block">{option.option_text}</span>
                {showHindi && option.option_text_hi && (
                  <span className="block text-xs text-slate-500 mt-0.5">{option.option_text_hi}</span>
                )}
              </span>

              {/* Status Icons in Review/Study Mode */}
              {(showExplanation || mode === 'review') && isCorrect && (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 self-center" />
              )}
              {(showExplanation || mode === 'review') && isChosen && !isCorrect && (
                <XCircle className="h-5 w-5 text-rose-600 flex-shrink-0 self-center" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation & Mistake Actions */}
      {mode !== 'cbt' && (
        <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowExplanation(!showExplanation)}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            {showExplanation ? (
              <>
                <ChevronUp className="h-3.5 w-3.5 mr-1" /> Hide Detailed Explanation
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5 mr-1" /> View Solution & Explanation
              </>
            )}
          </Button>

          {/* Add to Mistake Notebook Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMistakeDialog(!showMistakeDialog)}
            className="text-xs text-slate-600 border-slate-200 hover:bg-slate-50"
          >
            <AlertTriangle className="h-3.5 w-3.5 mr-1 text-amber-500" />
            Log in Mistake Notebook
          </Button>
        </div>
      )}

      {/* Explanation Box */}
      {showExplanation && question.explanation && (
        <div className="rounded-lg border border-blue-100 bg-blue-50/40 p-4 text-sm text-slate-800 space-y-2">
          <div className="font-semibold text-blue-900 flex items-center gap-1.5 text-xs uppercase tracking-wider">
            <HelpCircle className="h-4 w-4 text-blue-600" />
            Detailed Solution & Provenance
          </div>
          <MarkdownView content={question.explanation.content} />

          {question.source?.attribution_notes && (
            <div className="pt-2 border-t border-blue-100/60 text-xs text-slate-500">
              <span className="font-semibold">Source Reference:</span> {question.source.source_title} ({question.source.attribution_notes})
            </div>
          )}
        </div>
      )}

      {/* Mistake Classification Dialog Drawer */}
      {showMistakeDialog && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 space-y-3">
          <div className="font-semibold text-amber-900 text-xs uppercase tracking-wider">
            Classify Your Mistake
          </div>
          <p className="text-xs text-slate-600">
            Categorizing your errors helps the analytics engine diagnose weak areas and suggest targeted revisions.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {(
              [
                ['conceptual', 'Conceptual Gap'],
                ['application', 'Incorrect Application'],
                ['calculation', 'Calculation Error'],
                ['misread', 'Misread Question'],
                ['guessing', 'Unsure / Guess'],
                ['other', 'Other Reason'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setErrorCategory(val)}
                className={cn(
                  'rounded border px-2.5 py-1.5 text-xs text-left font-medium transition-colors cursor-pointer',
                  errorCategory === val
                    ? 'border-amber-600 bg-amber-100 text-amber-950 font-semibold'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <textarea
            value={personalNote}
            onChange={(e) => setPersonalNote(e.target.value)}
            placeholder="Write a personal note (e.g. remember BCNF requires determinants to be superkeys)..."
            className="w-full rounded-md border border-slate-200 bg-white p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
            rows={2}
          />

          <div className="flex items-center justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMistakeDialog(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSaveMistake}
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs"
            >
              {mistakeSaved ? 'Saved to Notebook!' : 'Save Mistake'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

