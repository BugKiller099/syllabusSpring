import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-slate-900 text-slate-50',
        secondary: 'border-transparent bg-slate-100 text-slate-900',
        outline: 'text-slate-950 border-slate-200',
        destructive: 'border-rose-200 bg-rose-50 text-rose-700',
        // Origin badges
        authentic_pyq: 'border-emerald-200 bg-emerald-50 text-emerald-800 font-medium',
        pyq_style: 'border-sky-200 bg-sky-50 text-sky-800 font-medium',
        original_practice: 'border-purple-200 bg-purple-50 text-purple-800 font-medium',
        // Difficulty badges
        easy: 'border-teal-200 bg-teal-50 text-teal-800',
        medium: 'border-amber-200 bg-amber-50 text-amber-800',
        hard: 'border-rose-200 bg-rose-50 text-rose-800',
        // Status badges
        published: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        draft: 'border-slate-200 bg-slate-50 text-slate-600',
        pending_review: 'border-amber-200 bg-amber-50 text-amber-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

