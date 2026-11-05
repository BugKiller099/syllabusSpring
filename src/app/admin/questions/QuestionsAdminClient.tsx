'use client';

import React, { useState } from 'react';
import {
  HelpCircle,
  Plus,
  Search,
  Sparkles,
  CheckCircle2,
  FileCheck,
  Edit,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { Question, QuestionOrigin, DifficultyLevel } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { AiContentService } from '@/lib/ai/aiService';

interface QuestionsAdminClientProps {
  initialQuestions: Question[];
}

export function QuestionsAdminClient({ initialQuestions }: QuestionsAdminClientProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [search, setSearch] = useState('');
  const [originFilter, setOriginFilter] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [generatingForId, setGeneratingForId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // New question form state
  const [newText, setNewText] = useState('');
  const [newOrigin, setNewOrigin] = useState<QuestionOrigin>('authentic_pyq');
  const [newDifficulty, setNewDifficulty] = useState<DifficultyLevel>('medium');
  const [newExamName, setNewExamName] = useState('Bihar STET');
  const [newYear, setNewYear] = useState('2024');
  const [newQNum, setNewQNum] = useState('45');
  const [newOptA, setNewOptA] = useState('');
  const [newOptB, setNewOptB] = useState('');
  const [newOptC, setNewOptC] = useState('');
  const [newOptD, setNewOptD] = useState('');
  const [newCorrectKey, setNewCorrectKey] = useState('A');

  const handleGenerateExplanationWithAi = async (q: Question) => {
    setGeneratingForId(q.id);
    const result = await AiContentService.generateDraft({
      topicTitle: 'Database Normalization / OS',
      subjectName: 'Computer Science',
      sourceContext: q.question_text,
      contentType: 'explanation',
    });

    setGeneratingForId(null);
    setNotice(
      `AI draft generated for Q#${q.id.slice(0, 6)}! Draft sent to the Human Review Queue (status: pending_review). Not published to students yet.`
    );
    setTimeout(() => setNotice(null), 5000);
  };

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim() || !newOptA.trim() || !newOptB.trim()) return;

    const newQ: Question = {
      id: `q-custom-${Date.now()}`,
      topic_id: 'top-norm',
      question_text: newText,
      question_type: 'single_choice',
      question_origin: newOrigin,
      difficulty: newDifficulty,
      marks: 1.0,
      negative_marks: 0.0,
      status: 'published',
      created_by: null,
      reviewed_by: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      options: [
        { id: 'opt-new-a', question_id: 'temp', option_key: 'A', option_text: newOptA, is_correct: newCorrectKey === 'A', sort_order: 1 },
        { id: 'opt-new-b', question_id: 'temp', option_key: 'B', option_text: newOptB, is_correct: newCorrectKey === 'B', sort_order: 2 },
        { id: 'opt-new-c', question_id: 'temp', option_key: 'C', option_text: newOptC || 'None of the above', is_correct: newCorrectKey === 'C', sort_order: 3 },
        { id: 'opt-new-d', question_id: 'temp', option_key: 'D', option_text: newOptD || 'All of the above', is_correct: newCorrectKey === 'D', sort_order: 4 },
      ],
      source: newOrigin === 'authentic_pyq' ? {
        id: `src-${Date.now()}`,
        question_id: 'temp',
        exam_name: newExamName,
        year: parseInt(newYear, 10),
        paper: 'Paper II - Computer Science',
        original_question_number: parseInt(newQNum, 10),
        page_number: 1,
        source_title: `${newExamName} ${newYear} Official Exam Paper`,
        source_url: 'https://bsebstet.com',
        source_type: 'official_paper',
        attribution_notes: 'Verified past exam item',
        created_at: new Date().toISOString(),
      } : null,
    };

    setQuestions([newQ, ...questions]);
    setShowAddModal(false);
    setNotice('New question added to bank successfully!');
    setTimeout(() => setNotice(null), 3000);
  };

  const filtered = questions.filter((q) => {
    if (originFilter !== 'all' && q.question_origin !== originFilter) return false;
    if (search.trim() && !q.question_text.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Question Bank Management
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Manage authentic previous-year questions, options, difficulty tags, and verified source provenance.
          </p>
        </div>

        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xs"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          Add Question
        </Button>
      </div>

      {notice && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs font-semibold text-blue-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-blue-600 flex-shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-[280px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-9 pr-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500">Origin:</span>
          <select
            value={originFilter}
            onChange={(e) => setOriginFilter(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-700"
          >
            <option value="all">All Origins</option>
            <option value="authentic_pyq">Authentic PYQ</option>
            <option value="pyq_style">PYQ-Style</option>
            <option value="original_practice">Original Practice</option>
          </select>
        </div>
      </div>

      {/* Questions Data Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-3.5">Question Text</th>
                <th className="p-3.5">Origin & Provenance</th>
                <th className="p-3.5">Difficulty</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-3.5 max-w-md">
                    <div className="font-medium text-slate-900 line-clamp-2">
                      {q.question_text}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {q.options?.length} Options • +{q.marks} / -{q.negative_marks}
                    </div>
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    {q.question_origin === 'authentic_pyq' ? (
                      <div>
                        <Badge variant="authentic_pyq" className="text-[10px]">
                          AUTHENTIC PYQ
                        </Badge>
                        {q.source && (
                          <div className="text-[11px] text-slate-500 mt-0.5 font-medium">
                            {q.source.exam_name} {q.source.year} (Q#{q.source.original_question_number})
                          </div>
                        )}
                      </div>
                    ) : (
                      <Badge variant="pyq_style" className="text-[10px]">
                        {q.question_origin.replace('_', ' ').toUpperCase()}
                      </Badge>
                    )}
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    <Badge variant={q.difficulty} className="text-[10px] capitalize">
                      {q.difficulty}
                    </Badge>
                  </td>
                  <td className="p-3.5 whitespace-nowrap">
                    <Badge variant="published" className="text-[10px]">
                      {q.status}
                    </Badge>
                  </td>
                  <td className="p-3.5 text-right whitespace-nowrap">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleGenerateExplanationWithAi(q)}
                      disabled={generatingForId === q.id}
                      className="text-[11px] text-purple-700 hover:bg-purple-50 mr-2"
                    >
                      <Sparkles className="h-3 w-3 mr-1 text-purple-600" />
                      {generatingForId === q.id ? 'Drafting...' : 'AI Explain'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Question Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Add New Question to Bank</h2>
            <form onSubmit={handleCreateQuestion} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Question Prompt *</label>
                <textarea
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="Enter the full question text here..."
                  required
                  rows={3}
                  className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Origin *</label>
                  <select
                    value={newOrigin}
                    onChange={(e) => setNewOrigin(e.target.value as QuestionOrigin)}
                    className="w-full rounded-md border border-slate-200 p-2 text-xs"
                  >
                    <option value="authentic_pyq">Authentic PYQ (Past Exam)</option>
                    <option value="pyq_style">PYQ-Style Practice</option>
                    <option value="original_practice">Original Practice</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Difficulty *</label>
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value as DifficultyLevel)}
                    className="w-full rounded-md border border-slate-200 p-2 text-xs"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>

              {/* Source attribution fields if Authentic PYQ */}
              {newOrigin === 'authentic_pyq' && (
                <div className="rounded-lg bg-emerald-50/60 border border-emerald-200 p-3 space-y-2">
                  <div className="font-bold text-emerald-900 text-[11px] uppercase tracking-wider">
                    Official Source Provenance
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-slate-600 mb-0.5">Exam Name</label>
                      <input
                        type="text"
                        value={newExamName}
                        onChange={(e) => setNewExamName(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-white p-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 mb-0.5">Year</label>
                      <input
                        type="number"
                        value={newYear}
                        onChange={(e) => setNewYear(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-white p-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 mb-0.5">Question #</label>
                      <input
                        type="number"
                        value={newQNum}
                        onChange={(e) => setNewQNum(e.target.value)}
                        className="w-full rounded border border-slate-200 bg-white p-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Options */}
              <div className="space-y-2">
                <label className="block text-slate-700 font-semibold">Options & Correct Answer</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <span className="font-bold text-slate-500 mr-1">A:</span>
                    <input
                      type="text"
                      value={newOptA}
                      onChange={(e) => setNewOptA(e.target.value)}
                      placeholder="Option A text..."
                      required
                      className="w-5/6 rounded border border-slate-200 p-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 mr-1">B:</span>
                    <input
                      type="text"
                      value={newOptB}
                      onChange={(e) => setNewOptB(e.target.value)}
                      placeholder="Option B text..."
                      required
                      className="w-5/6 rounded border border-slate-200 p-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 mr-1">C:</span>
                    <input
                      type="text"
                      value={newOptC}
                      onChange={(e) => setNewOptC(e.target.value)}
                      placeholder="Option C text..."
                      className="w-5/6 rounded border border-slate-200 p-1.5 text-xs"
                    />
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 mr-1">D:</span>
                    <input
                      type="text"
                      value={newOptD}
                      onChange={(e) => setNewOptD(e.target.value)}
                      placeholder="Option D text..."
                      className="w-5/6 rounded border border-slate-200 p-1.5 text-xs"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <span className="font-semibold text-slate-700">Correct Option:</span>
                  {(['A', 'B', 'C', 'D'] as const).map((key) => (
                    <label key={key} className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="radio"
                        name="correctOpt"
                        checked={newCorrectKey === key}
                        onChange={() => setNewCorrectKey(key)}
                      />
                      <span>Option {key}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Save Question
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

