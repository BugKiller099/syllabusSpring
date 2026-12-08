'use client';

import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Sparkles,
  Flame,
} from 'lucide-react';
import { Question } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MarkdownView } from '@/components/ui/markdown-view';
import { cn } from '@/lib/utils';

interface TopicTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  questions: Question[];
}

export function TopicTestModal({
  isOpen,
  onClose,
  title,
  subtitle,
  questions,
}: TopicTestModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const currentQ = questions[currentIndex];
  const total = questions.length;
  const answeredCount = Object.keys(userAnswers).length;

  const handleSelectOption = (key: string) => {
    if (!currentQ || userAnswers[currentQ.id]) return; // lock answer once clicked
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: key,
    }));
  };

  const selectedKey = currentQ ? userAnswers[currentQ.id] : null;
  const isAnswered = selectedKey !== null && selectedKey !== undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[96vh] sm:max-h-[92vh] flex flex-col bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden text-slate-100">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-800/80 bg-slate-950/70 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <span className="shrink-0 px-2 py-0.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center gap-1">
              <Flame className="w-3 h-3 fill-rose-500 text-rose-500" />
              TEST
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm sm:text-lg font-bold text-white tracking-tight truncate">{title}</h2>
              {subtitle && <p className="text-[11px] sm:text-xs text-slate-400 truncate">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <span className="text-[11px] sm:text-xs font-medium text-slate-400 bg-slate-800/80 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-slate-700 whitespace-nowrap">
              {total} Qs
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              aria-label="Close test"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
          {total === 0 ? (
            <div className="py-16 text-center space-y-3">
              <HelpCircle className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-base font-semibold text-slate-300">No questions available</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                No authentic PYQs currently matched to this specific filter in the database.
              </p>
            </div>
          ) : currentQ ? (
            <div className="space-y-6">
              {/* Question Meta Header Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/60">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-300">
                    Q{currentIndex + 1}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-300 font-medium">{title}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400">MCQ</span>
                  {currentQ.source?.source_title && (
                    <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 text-[11px]">
                      {currentQ.source.source_title}
                    </Badge>
                  )}
                  <Badge variant="outline" className="bg-emerald-950/60 text-emerald-400 border-emerald-800/50 text-[10px]">
                    {currentQ.difficulty.toUpperCase()}
                  </Badge>
                </div>

                <button
                  onClick={() =>
                    setBookmarked((prev) => ({
                      ...prev,
                      [currentQ.id]: !prev[currentQ.id],
                    }))
                  }
                  className="text-slate-400 hover:text-amber-400 transition"
                  title="Bookmark question"
                >
                  <Bookmark
                    className={cn('w-4 h-4', bookmarked[currentQ.id] && 'fill-amber-400 text-amber-400')}
                  />
                </button>
              </div>

              {/* Question Text */}
              <div className="text-base sm:text-lg font-medium text-slate-100 leading-relaxed">
                {currentQ.question_text}
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options?.map((option) => {
                  const isChosen = selectedKey === option.option_key;
                  const isCorrect = option.is_correct;

                  let optionStyle = 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/50 hover:border-slate-700 text-slate-200';

                  if (isAnswered) {
                    if (isCorrect) {
                      optionStyle = 'border-emerald-500 bg-emerald-950/40 text-emerald-100 ring-1 ring-emerald-500/50';
                    } else if (isChosen && !isCorrect) {
                      optionStyle = 'border-rose-500 bg-rose-950/40 text-rose-100 ring-1 ring-rose-500/50';
                    } else {
                      optionStyle = 'border-slate-800/60 bg-slate-900/40 text-slate-400 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(option.option_key)}
                      disabled={isAnswered}
                      className={cn(
                        'w-full flex items-start gap-3 rounded-xl border p-4 text-left text-sm transition-all cursor-pointer',
                        optionStyle
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold border transition-colors',
                          isAnswered && isCorrect
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : isAnswered && isChosen && !isCorrect
                              ? 'bg-rose-600 text-white border-rose-500'
                              : 'bg-slate-800 text-slate-300 border-slate-700'
                        )}
                      >
                        {option.option_key}
                      </span>
                      <span className="flex-1 pt-0.5 leading-relaxed">{option.option_text}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 self-center" />
                      )}
                      {isAnswered && isChosen && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 self-center" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Detailed Explanation Reveal */}
              {isAnswered && currentQ.explanation && (
                <div className="rounded-xl border border-blue-900/40 bg-blue-950/30 p-5 text-sm text-slate-200 space-y-3 animate-in fade-in duration-300">
                  <div className="font-bold text-blue-400 flex items-center gap-2 text-xs uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    Detailed Solution & Official Provenance
                  </div>
                  <MarkdownView content={currentQ.explanation.content} className="text-slate-200" />
                  {currentQ.source?.source_title && (
                    <div className="pt-2 border-t border-blue-900/40 text-xs text-slate-400">
                      <span className="font-semibold text-slate-300">Source:</span> {currentQ.source.source_title}
                      {currentQ.source.attribution_notes ? ` (${currentQ.source.attribution_notes})` : ''}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Modal Bottom Footer Navigation */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-4 py-3 sm:px-6 sm:py-4 border-t border-slate-800/80 bg-slate-950/80 gap-3">
          <div className="flex items-center justify-between sm:justify-start gap-2 text-xs text-slate-400">
            <span>
              Question <strong className="text-white">{currentIndex + 1}</strong> of{' '}
              <strong className="text-white">{total}</strong>
            </span>
            <span className="text-slate-600">•</span>
            <span>{answeredCount} answered</span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="w-full sm:w-auto bg-slate-900 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 text-xs sm:text-sm h-9"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              size="sm"
              onClick={() => setCurrentIndex((prev) => Math.min(total - 1, prev + 1))}
              disabled={currentIndex === total - 1}
              className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white font-medium disabled:opacity-40 text-xs sm:text-sm h-9"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

