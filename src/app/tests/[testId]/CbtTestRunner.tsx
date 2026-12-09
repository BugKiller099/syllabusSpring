'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  HelpCircle,
  Bookmark,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { Test, Question, ErrorCategory } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn, formatDuration } from '@/lib/utils';
import { QuestionCard } from '@/components/questions/QuestionCard';
import { StimulusPane } from '@/components/questions/StimulusPane';

interface CbtTestRunnerProps {
  test: Test;
  questions: Question[];
}

export function CbtTestRunner({ test, questions }: CbtTestRunnerProps) {
  // Test State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({}); // questionId -> optionKey
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [visitedQuestions, setVisitedQuestions] = useState<Record<string, boolean>>({
    [questions[0]?.id || '']: true,
  });
  const [secondsRemaining, setSecondsRemaining] = useState(test.duration_minutes * 60);
  const [timeSpent, setTimeSpent] = useState(0);
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [showHindi, setShowHindi] = useState(true);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);

  const currentQId = questions[currentIndex]?.id;

  // Timer countdown
  useEffect(() => {
    if (isSubmitted) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
      setTimeSpent((prev) => prev + 1);
      if (currentQId) {
        setQuestionTimes((prev) => ({
          ...prev,
          [currentQId]: (prev[currentQId] || 0) + 1,
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isSubmitted, currentQId]);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (key: string) => {
    if (!currentQ || isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: key,
    }));
  };

  const handleClearResponse = () => {
    if (!currentQ || isSubmitted) return;
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
  };

  const handleToggleMarkReview = () => {
    if (!currentQ || isSubmitted) return;
    setMarkedForReview((prev) => ({
      ...prev,
      [currentQ.id]: !prev[currentQ.id],
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setVisitedQuestions((prev) => ({
        ...prev,
        [questions[nextIndex].id]: true,
      }));
    } else {
      // On the final question, Save & Next confirms submission
      setShowConfirmModal(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const jumpToQuestion = (index: number) => {
    setCurrentIndex(index);
    setVisitedQuestions((prev) => ({
      ...prev,
      [questions[index].id]: true,
    }));
  };

  const handleFinalSubmit = () => {
    setIsSubmitted(true);
    setShowConfirmModal(false);
    const payload = {
      testId: test.id,
      score,
      totalTimeSec: timeSpent,
      responses: questions.map((q) => {
        const chosen = userAnswers[q.id];
        const correctOpt = q.options?.find((o) => o.is_correct);
        const ok = Boolean(chosen && chosen === correctOpt?.option_key);
        return {
          questionId: q.id,
          topicId: q.topic_id,
          isCorrect: ok,
          marksAwarded: ok ? Number(q.marks || 1) : 0,
          timeSpentSec: questionTimes[q.id] || 0,
        };
      }),
    };
    fetch('/api/tests/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => null);
  };

  // Evaluation calculations
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let score = 0;

  questions.forEach((q) => {
    const chosenKey = userAnswers[q.id];
    const correctOpt = q.options?.find((o) => o.is_correct);
    if (chosenKey) {
      if (chosenKey === correctOpt?.option_key) {
        correctCount += 1;
        score += Number(q.marks || 1);
      } else {
        incorrectCount += 1;
        score -= Number(q.negative_marks || 0);
      }
    }
  });

  const unansweredCount = totalQuestions - (correctCount + incorrectCount);
  const accuracy = (correctCount + incorrectCount) > 0
    ? Math.round((correctCount / (correctCount + incorrectCount)) * 100)
    : 0;

  // -------------------------------------------------------------------
  // RENDER: RESULTS PAGE POST-SUBMISSION
  // -------------------------------------------------------------------
  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 py-6 px-4">
        {/* Results Banner */}
        <div className="rounded-2xl border border-blue-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <Badge variant="published" className="text-xs">
                Test Completed
              </Badge>
              <h1 className="text-2xl font-bold text-slate-900 mt-1">
                {test.title} — Performance Report
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Evaluated under Bihar STET official marking rules (+1.00 correct, 0.00 negative)
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 font-medium uppercase">Total Score</span>
              <div className="text-3xl font-extrabold text-blue-600">
                {score.toFixed(2)} <span className="text-base font-normal text-slate-400">/ {test.total_marks}</span>
              </div>
            </div>
          </div>

          {/* 4 Score Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 text-center">
              <div className="text-xs font-semibold text-emerald-800 uppercase">Correct</div>
              <div className="text-xl font-bold text-emerald-700 mt-1">{correctCount}</div>
            </div>

            <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-3 text-center">
              <div className="text-xs font-semibold text-rose-800 uppercase">Incorrect</div>
              <div className="text-xl font-bold text-rose-700 mt-1">{incorrectCount}</div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <div className="text-xs font-semibold text-slate-600 uppercase">Unanswered</div>
              <div className="text-xl font-bold text-slate-700 mt-1">{unansweredCount}</div>
            </div>

            <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-center">
              <div className="text-xs font-semibold text-indigo-800 uppercase">Accuracy</div>
              <div className="text-xl font-bold text-indigo-700 mt-1">{accuracy}%</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-500">
            <span>Time Taken: <strong className="text-slate-800">{formatDuration(timeSpent)}</strong></span>
            <div className="flex items-center gap-2">
              <Link href="/practice">
                <Button variant="outline" size="sm" className="text-xs">
                  <ArrowLeft className="h-3.5 w-3.5 mr-1" />
                  Practice Hub
                </Button>
              </Link>
              <Button
                size="sm"
                onClick={() => {
                  setIsSubmitted(false);
                  setUserAnswers({});
                  setMarkedForReview({});
                  setCurrentIndex(0);
                  setSecondsRemaining(test.duration_minutes * 60);
                  setTimeSpent(0);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5 mr-1" />
                Retake Quiz
              </Button>
            </div>
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Complete Question Review & Explanations
          </h2>
          <p className="text-xs text-slate-500 -mt-2">
            Review your answers, verify official explanations, and log any errors directly into your Mistake Notebook.
          </p>

          <div className="space-y-4">
            {questions.map((q, idx) => (
              <div key={q.id} className="space-y-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Question {idx + 1} of {totalQuestions}
                </div>
                <QuestionCard
                  question={q}
                  mode="review"
                  selectedOptionKey={userAnswers[q.id]}
                  showExplanationImmediately={true}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------
  // RENDER: LIVE CBT EXAM SCREEN
  // -------------------------------------------------------------------
  const answeredCount = Object.keys(userAnswers).length;
  const reviewCount = Object.keys(markedForReview).filter((k) => markedForReview[k]).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Test Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-3 sm:px-6 py-2.5 sm:py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">{test.title}</h1>
            <div className="text-[11px] sm:text-xs text-slate-500">
              Question {currentIndex + 1} of {questions.length} • Paper II
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowHindi((h) => !h)}
              className="text-xs h-8 px-2.5"
            >
              {showHindi ? 'EN + HI' : 'EN Only'}
            </Button>
            {/* Timer Badge */}
            <div
              className={cn(
                'flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border font-mono font-bold text-xs sm:text-sm',
                secondsRemaining < 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700 animate-pulse'
                  : 'border-slate-200 bg-slate-50 text-slate-800'
              )}
            >
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>{formatDuration(secondsRemaining)}</span>
            </div>

            {/* Mobile Palette Toggle Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMobilePalette((prev) => !prev)}
              className="lg:hidden text-xs px-2.5 h-8 border-slate-300"
              title="Toggle Question Palette"
            >
              <span className="font-mono font-bold text-blue-600">{answeredCount}/{questions.length}</span>
            </Button>

            <Button
              onClick={() => setShowConfirmModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3 sm:px-4 h-8 sm:h-9"
            >
              Submit
            </Button>
          </div>
        </div>
      </header>

      {/* Main Split Interface */}
      <div className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-4 p-3 sm:p-4">
        {/* Left 3 cols: Question Area (or Split-Pane RC/DI when stimulus is present) */}
        <div className="lg:col-span-3 space-y-4">
          {currentQ && currentQ.stimulus_payload && (currentQ.stimulus_payload.passage_text || currentQ.stimulus_payload.rows) ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
              <StimulusPane stimulus={currentQ.stimulus_payload} showHindi={showHindi} />
              <QuestionCard
                question={currentQ}
                mode="cbt"
                showHindi={showHindi}
                selectedOptionKey={userAnswers[currentQ.id]}
                onSelectOption={handleSelectOption}
              />
            </div>
          ) : (
            currentQ && (
              <QuestionCard
                question={currentQ}
                mode="cbt"
                showHindi={showHindi}
                selectedOptionKey={userAnswers[currentQ.id]}
                onSelectOption={handleSelectOption}
              />
            )
          )}

          {/* Action Navigation Bar */}
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-3.5 space-y-2.5 sm:space-y-0 sm:flex sm:items-center sm:justify-between sm:gap-2 shadow-xs">
            {/* Primary Action Buttons: Previous & Save and Next (Prominent on Mobile) */}
            <div className="grid grid-cols-2 gap-2 sm:order-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="text-xs h-9 sm:h-8"
              >
                <ArrowLeft className="h-3.5 w-3.5 mr-1" />
                Previous
              </Button>
              <Button
                size="sm"
                onClick={handleNext}
                className={cn(
                  'text-white text-xs h-9 sm:h-8',
                  currentIndex === questions.length - 1
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-blue-600 hover:bg-blue-700'
                )}
              >
                {currentIndex === questions.length - 1 ? (
                  <>
                    Save & Submit
                    <CheckCircle2 className="h-3.5 w-3.5 ml-1" />
                  </>
                ) : (
                  <>
                    Save & Next
                    <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </>
                )}
              </Button>
            </div>

            {/* Secondary Actions: Clear & Mark for Review */}
            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:order-1">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearResponse}
                className="text-xs text-slate-600 h-9 sm:h-8"
              >
                Clear
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleToggleMarkReview}
                className={cn(
                  'text-xs h-9 sm:h-8',
                  markedForReview[currentQ?.id || '']
                    ? 'border-purple-300 bg-purple-50 text-purple-700'
                    : 'text-slate-600'
                )}
              >
                {markedForReview[currentQ?.id || ''] ? 'Marked' : 'Mark Review'}
              </Button>
            </div>
          </div>

          {/* Mobile Collapsible Palette Trigger Banner */}
          <div className="lg:hidden">
            <button
              onClick={() => setShowMobilePalette(!showMobilePalette)}
              className="w-full rounded-xl border border-slate-200 bg-white p-3 flex items-center justify-between text-xs font-bold text-slate-800 shadow-xs"
            >
              <span className="flex items-center gap-2">
                <span>Question Palette</span>
                <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-mono text-[11px]">
                  {answeredCount}/{questions.length} answered
                </span>
              </span>
              <span className="text-blue-600 font-semibold">{showMobilePalette ? 'Hide Palette ▲' : 'Open Palette ▼'}</span>
            </button>
          </div>
        </div>

        {/* Right 1 col: Question Palette */}
        <div className={cn("space-y-4", !showMobilePalette && "hidden lg:block")}>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Question Palette
              </h2>
              <span className="text-xs text-slate-500 font-mono font-semibold lg:hidden">
                {answeredCount}/{questions.length}
              </span>
            </div>

            {/* Status Legend */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-emerald-600"></span>
                <span>Answered ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-purple-600"></span>
                <span>Review ({reviewCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-slate-300"></span>
                <span>Not Visited</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-rose-500"></span>
                <span>Unanswered</span>
              </div>
            </div>

            {/* Palette Buttons Grid */}
            <div className="grid grid-cols-5 gap-2 max-h-[340px] overflow-y-auto p-1">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = !!userAnswers[q.id];
                const isMarked = !!markedForReview[q.id];
                const isVisited = !!visitedQuestions[q.id];

                let colorStyle = 'bg-slate-100 text-slate-700 border-slate-200';
                if (isMarked) {
                  colorStyle = 'bg-purple-600 text-white border-purple-600';
                } else if (isAnswered) {
                  colorStyle = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isVisited) {
                  colorStyle = 'bg-rose-50 text-rose-700 border-rose-300';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      jumpToQuestion(idx);
                      // On mobile screen width, auto close palette to see question
                      if (window.innerWidth < 1024) {
                        setShowMobilePalette(false);
                      }
                    }}
                    className={cn(
                      'h-9 w-9 rounded-md text-xs font-bold border transition-all cursor-pointer flex items-center justify-center',
                      colorStyle,
                      isCurrent && 'ring-2 ring-blue-600 ring-offset-2'
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Submit Your Examination?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Once submitted, your responses will be evaluated against the answer key and your full performance report will be generated.
            </p>

            <div className="rounded-lg bg-slate-50 p-3 space-y-2 text-xs border border-slate-100">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Questions:</span>
                <span className="font-bold text-slate-900">{questions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Answered Questions:</span>
                <span className="font-bold text-emerald-600">{answeredCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Marked for Review:</span>
                <span className="font-bold text-purple-600">{reviewCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Unanswered Questions:</span>
                <span className="font-bold text-rose-600">{questions.length - answeredCount}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowConfirmModal(false)}
                className="text-xs"
              >
                Resume Exam
              </Button>
              <Button
                size="sm"
                onClick={handleFinalSubmit}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                Confirm & Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

