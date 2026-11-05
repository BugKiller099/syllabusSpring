'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { cn } from '@/lib/utils';

interface MarkdownViewProps {
  content: string;
  className?: string;
  variant?: 'dark' | 'light';
}

export function MarkdownView({ content, className, variant = 'dark' }: MarkdownViewProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={cn(
        'markdown-body text-sm leading-relaxed space-y-3',
        isDark ? 'text-slate-200' : 'text-slate-800',
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ node, ...props }) => (
            <h1
              className={cn(
                'text-xl sm:text-2xl font-bold tracking-tight mt-6 mb-3',
                isDark ? 'text-white' : 'text-slate-900'
              )}
              {...props}
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              className={cn(
                'text-base sm:text-lg font-bold mt-6 mb-3 pb-2 border-b flex items-center gap-2',
                isDark
                  ? 'text-rose-400 border-slate-800'
                  : 'text-slate-900 border-slate-200'
              )}
              {...props}
            />
          ),
          h3: ({ node, ...props }) => (
            <h3
              className={cn(
                'text-sm sm:text-base font-bold mt-4 mb-2',
                isDark ? 'text-white' : 'text-slate-900'
              )}
              {...props}
            />
          ),
          h4: ({ node, ...props }) => (
            <h4
              className={cn(
                'text-xs sm:text-sm font-semibold mt-3 mb-1',
                isDark ? 'text-slate-300' : 'text-slate-800'
              )}
              {...props}
            />
          ),
          p: ({ node, ...props }) => (
            <p
              className={cn(
                'text-sm leading-relaxed mb-3',
                isDark ? 'text-slate-200' : 'text-slate-700'
              )}
              {...props}
            />
          ),
          strong: ({ node, ...props }) => (
            <strong
              className={cn(
                'font-bold',
                isDark ? 'text-white' : 'text-slate-900'
              )}
              {...props}
            />
          ),
          em: ({ node, ...props }) => (
            <em
              className={cn(
                'italic',
                isDark ? 'text-rose-300' : 'text-slate-800'
              )}
              {...props}
            />
          ),
          ul: ({ node, ...props }) => (
            <ul
              className={cn(
                'list-disc pl-5 my-3 space-y-1.5 text-sm',
                isDark
                  ? 'text-slate-200 marker:text-rose-400'
                  : 'text-slate-700 marker:text-slate-400'
              )}
              {...props}
            />
          ),
          ol: ({ node, ...props }) => (
            <ol
              className={cn(
                'list-decimal pl-5 my-3 space-y-1.5 text-sm',
                isDark
                  ? 'text-slate-200 marker:text-rose-400'
                  : 'text-slate-700 marker:text-slate-400'
              )}
              {...props}
            />
          ),
          li: ({ node, ...props }) => (
            <li
              className={cn(
                'text-sm leading-relaxed',
                isDark ? 'text-slate-200' : 'text-slate-700'
              )}
              {...props}
            />
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote
              className={cn(
                'border-l-4 rounded-r-xl p-4 my-3 text-xs sm:text-sm font-medium',
                isDark
                  ? 'border-rose-500 bg-rose-950/30 text-rose-200 border-t border-b border-r border-rose-900/40'
                  : 'border-blue-500 bg-blue-50/60 text-blue-950'
              )}
              {...props}
            />
          ),
          table: ({ node, ...props }) => (
            <div
              className={cn(
                'overflow-x-auto my-4 rounded-xl border shadow-lg',
                isDark
                  ? 'border-slate-800 bg-slate-950'
                  : 'border-slate-200 bg-white'
              )}
            >
              <table
                className={cn(
                  'min-w-full divide-y text-left text-xs sm:text-sm',
                  isDark ? 'divide-slate-800' : 'divide-slate-200'
                )}
                {...props}
              />
            </div>
          ),
          thead: ({ node, ...props }) => (
            <thead
              className={cn(
                'font-bold uppercase tracking-wider text-[11px] border-b',
                isDark
                  ? 'bg-slate-900 text-rose-300 border-slate-800'
                  : 'bg-slate-50 text-slate-600 border-slate-200'
              )}
              {...props}
            />
          ),
          tbody: ({ node, ...props }) => (
            <tbody
              className={cn(
                'divide-y',
                isDark
                  ? 'divide-slate-800/60 bg-slate-950'
                  : 'divide-slate-100 bg-white'
              )}
              {...props}
            />
          ),
          th: ({ node, ...props }) => (
            <th
              className={cn(
                'px-4 py-3 font-semibold',
                isDark ? 'text-rose-300 bg-slate-900' : 'text-slate-700 bg-slate-50'
              )}
              {...props}
            />
          ),
          td: ({ node, ...props }) => (
            <td
              className={cn(
                'px-4 py-3 leading-relaxed border-t',
                isDark
                  ? 'border-slate-800/60 text-slate-200'
                  : 'border-slate-100 text-slate-700'
              )}
              {...props}
            />
          ),
          hr: ({ node, ...props }) => (
            <hr
              className={cn(
                'my-5',
                isDark ? 'border-slate-800' : 'border-slate-200'
              )}
              {...props}
            />
          ),
          code: ({ node, className, ...props }: any) => {
            const isBlock = className?.includes('language-');
            if (isBlock) {
              return (
                <pre
                  className={cn(
                    'overflow-x-auto rounded-xl p-4 text-xs my-3 font-mono border shadow-inner',
                    isDark
                      ? 'bg-slate-950 border-slate-800 text-slate-100'
                      : 'bg-slate-900 border-slate-800 text-slate-100'
                  )}
                >
                  <code {...props} />
                </pre>
              );
            }
            return (
              <code
                className={cn(
                  'rounded px-1.5 py-0.5 font-mono text-xs border',
                  isDark
                    ? 'bg-slate-800/90 text-rose-300 border-slate-700/80 font-semibold'
                    : 'bg-slate-100 text-slate-800 border-slate-200'
                )}
                {...props}
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
