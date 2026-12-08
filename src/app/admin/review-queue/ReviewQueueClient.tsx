'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Eye,
  Check,
  X,
  RotateCcw,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { MarkdownView } from '@/components/ui/markdown-view';
import { cn } from '@/lib/utils';

interface ReviewItem {
  id: string;
  contentType: 'revision_note' | 'explanation' | 'practice_question';
  title: string;
  topicName: string;
  subjectName: string;
  content: string;
  generationMethod: string;
  model: string;
  promptVersion: string;
  createdAt: string;
  status: 'pending_review' | 'approved' | 'rejected' | 'revision_requested';
  reviewerFeedback?: string;
}

export function ReviewQueueClient() {
  const [items, setItems] = useState<ReviewItem[]>([
    {
      id: 'rev-1',
      contentType: 'revision_note',
      title: 'Draft Revision Guide: Deadlock Handling & Banker\'s Algorithm',
      topicName: 'Deadlock Handling & Banker\'s Algorithm',
      subjectName: 'Computer Science (Operating Systems)',
      content: `# Deadlock Handling & Banker's Algorithm - High-Yield Review

## 1. The Four Coffman Conditions
For a deadlock to occur, all four conditions must hold simultaneously:
1. **Mutual Exclusion:** Resources cannot be shared.
2. **Hold and Wait:** A process is holding at least one resource and requesting additional ones.
3. **No Preemption:** Resources cannot be forcibly revoked from a process.
4. **Circular Wait:** A closed chain of processes exists where each holds resources needed by the next.

## 2. Deadlock Strategies
- **Avoidance:** Banker's Algorithm checks for a "Safe State" before granting allocations ($Allocation + Need \\le Max$).
- **Detection & Recovery:** Resource Allocation Graph (RAG) cycle checking.
- **Prevention:** Breaking any one of the 4 Coffman conditions.`,
      generationMethod: 'ai_gemini',
      model: 'gemini-1.5-flash',
      promptVersion: 'stet-v1.0',
      createdAt: 'Today, 2:15 PM',
      status: 'pending_review',
    },
    {
      id: 'rev-2',
      contentType: 'explanation',
      title: 'Detailed Pedagogical Explanation for BST Insertion Question',
      topicName: 'Binary Search Trees & Traversal',
      subjectName: 'Computer Science (Data Structures)',
      content: `**Correct Answer: B ($O(h)$ where $h$ is the height of the tree)**

### Detailed Examination Solution:
- In a Binary Search Tree (BST), insertion requires searching for the appropriate leaf position from the root down to a leaf.
- In the worst case (skewed tree), height $h = n$, leading to $O(n)$ time.
- In a balanced BST (such as an AVL or Red-Black Tree), height $h = O(\\log n)$.
- Therefore, insertion time complexity is fundamentally bounded by the tree's height $O(h)$.`,
      generationMethod: 'ai_gemini',
      model: 'gemini-1.5-flash',
      promptVersion: 'stet-v1.0',
      createdAt: 'Today, 1:40 PM',
      status: 'pending_review',
    },
  ]);

  const [activeItem, setActiveItem] = useState<ReviewItem | null>(items[0] || null);
  const [feedback, setFeedback] = useState('');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const handleDecision = async (
    decision: 'approved' | 'rejected' | 'revision_requested'
  ) => {
    if (!activeItem) return;

    await fetch('/api/admin/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contentId: activeItem.id,
        contentType: activeItem.contentType,
        decision,
        comments: feedback,
      }),
    }).catch(() => null);

    setItems((prev) =>
      prev.map((i) =>
        i.id === activeItem.id ? { ...i, status: decision, reviewerFeedback: feedback } : i
      )
    );

    setActionSuccess(
      decision === 'approved'
        ? `Item approved! Status updated to 'published' and now visible to students.`
        : `Item marked as ${decision.replace('_', ' ')}.`
    );

    setTimeout(() => {
      setActionSuccess(null);
      // Select next pending item if available
      const remaining = items.filter((i) => i.id !== activeItem.id && i.status === 'pending_review');
      setActiveItem(remaining[0] || null);
      setFeedback('');
    }, 1200);
  };

  const pendingCount = items.filter((i) => i.status === 'pending_review').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-amber-50 text-amber-900 border-amber-300">
            Human-in-the-Loop Gate
          </Badge>
          <span className="text-xs text-slate-500 font-medium">
            Strict Pre-Publication Verification
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
          Content Review & Approval Queue
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
          Every AI-generated revision note, explanation, and question draft must be inspected by an authorized reviewer. Unapproved content is never shown to students.
        </p>
      </div>

      {actionSuccess && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 text-sm font-semibold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Main Review Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Pending List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 uppercase tracking-wider">
            <span>Pending Review ({pendingCount})</span>
          </div>

          {items.map((item) => {
            const isSelected = activeItem?.id === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={cn(
                  'rounded-xl border p-4 transition-all cursor-pointer space-y-2',
                  isSelected
                    ? 'border-blue-600 bg-blue-50/40 shadow-xs ring-1 ring-blue-600'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                )}
              >
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-[10px] bg-slate-50 capitalize">
                    {item.contentType.replace('_', ' ')}
                  </Badge>
                  <span
                    className={cn(
                      'text-[10px] font-bold px-2 py-0.5 rounded-full capitalize',
                      item.status === 'pending_review'
                        ? 'bg-amber-100 text-amber-800'
                        : item.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    )}
                  >
                    {item.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="text-sm font-bold text-slate-900 line-clamp-1">
                  {item.title}
                </div>
                <div className="text-xs text-slate-500">
                  Topic: {item.topicName}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-purple-600" />
                    {item.model}
                  </span>
                  <span>{item.createdAt}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Inspection & Decision Console */}
        <div className="lg:col-span-2 space-y-4">
          {activeItem ? (
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Badge variant="outline" className="text-xs bg-purple-50 text-purple-800 border-purple-200">
                      Drafted by {activeItem.model} • Prompt {activeItem.promptVersion}
                    </Badge>
                    <CardTitle className="text-lg mt-2">{activeItem.title}</CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      Subject: {activeItem.subjectName} → Topic: {activeItem.topicName}
                    </CardDescription>
                  </div>

                  <Badge
                    variant={
                      activeItem.status === 'approved'
                        ? 'published'
                        : activeItem.status === 'pending_review'
                        ? 'pending_review'
                        : 'destructive'
                    }
                  >
                    Status: {activeItem.status.replace('_', ' ')}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pt-6">
                {/* Content Preview */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Draft Content Under Inspection
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 font-sans">
                    <MarkdownView content={activeItem.content} />
                  </div>
                </div>

                {/* Reviewer Feedback Input */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Reviewer Notes / Revision Instructions
                  </label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Provide constructive feedback if requesting revisions or logging decision..."
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={2}
                  />
                </div>

                {/* Action Buttons: Approve, Request Revision, Reject */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <Button
                    variant="outline"
                    onClick={() => handleDecision('rejected')}
                    className="text-xs border-rose-200 text-rose-700 hover:bg-rose-50"
                  >
                    <X className="h-3.5 w-3.5 mr-1" />
                    Reject Content
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={() => handleDecision('revision_requested')}
                      className="text-xs border-amber-300 text-amber-800 hover:bg-amber-50"
                    >
                      <RotateCcw className="h-3.5 w-3.5 mr-1" />
                      Request Revision
                    </Button>

                    <Button
                      onClick={() => handleDecision('approved')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
                    >
                      <Check className="h-3.5 w-3.5 mr-1" />
                      Approve & Publish to Students
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
              Select an item from the left queue to inspect.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

