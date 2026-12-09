'use client';

import React, { useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Sparkles, Users } from 'lucide-react';
import type { PlanTier } from '@/types/database';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function PricingClient({ currentPlan }: { currentPlan: PlanTier }) {
  const [activePlan, setActivePlan] = useState<PlanTier>(currentPlan);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const tiers: Array<{
    id: PlanTier;
    name: string;
    price: string;
    period: string;
    badge: string;
    features: string[];
    featured?: boolean;
  }> = [
    {
      id: 'free',
      name: 'Free Starter Wedge',
      price: '₹0',
      period: 'forever',
      badge: 'Acquisition Tier',
      features: [
        '12-Min Background Diagnostic + Curated 10-Unit Order',
        '5 Adaptive Daily Questions / day',
        'Starter Verified EN+HI Layer-1 Notes + Interactive Diagrams',
        'Sample Split-Pane DI & RC Passages',
      ],
    },
    {
      id: 'pro_cycle',
      name: 'Paper 1 Pro Pass',
      price: '₹499',
      period: 'per 6-month NTA cycle',
      badge: 'Most Popular',
      featured: true,
      features: [
        'Unlimited Adaptive Daily Queue (Foundation / Steady / Sprint)',
        'Full Verified 2020–2025 PYQ Bank (All 10 Units)',
        'All Bilingual EN+HI Layer-1 Notes + Rapid-Fire Revision',
        '25 Split-Screen DI/RC CBT Mocks + Spaced Mistake Notebook',
      ],
    },
    {
      id: 'institute_batch',
      name: 'Coaching / Cohort Pass',
      price: '₹199',
      period: 'per student / batch (50-seat pack ₹9,950)',
      badge: 'B2B Mentor Console',
      features: [
        'Everything in Paper 1 Pro for all enrolled students',
        'Multi-Student × 10-Unit Mastery Heatmap (/mentor/cohorts)',
        'Slow+Wrong & DI Time-Sink Early Intervention Alerts',
        '1-Click Rescue Concept Card Assignment + Invite Codes',
      ],
    },
  ];

  const handleCheckout = async (planId: PlanTier) => {
    setLoadingPlan(planId);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planTier: planId, demoActivate: false }),
      });
      const data = await res.json();
      if (data.mode === 'razorpay_live') {
        const scriptReady = await loadRazorpayCheckoutScript();
        if (!scriptReady || !window.Razorpay) {
          setStatusMessage(
            `Order ${data.orderId} ready, but Razorpay Checkout script could not load. Check network access.`
          );
          return;
        }

        const rzp = new window.Razorpay({
          key: data.keyId,
          amount: data.amountPaise,
          currency: data.currency || 'INR',
          name: 'SyllabusSetu UGC NET',
          description: data.plan.name,
          order_id: data.orderId,
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            const verifyRes = await fetch('/api/billing/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                planTier: planId,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.verified) {
              setActivePlan(planId);
              setStatusMessage(`Payment verified! "${data.plan.name}" is now active.`);
            } else {
              setStatusMessage(verifyData.error || 'Payment verification failed');
            }
          },
          theme: { color: '#2563eb' },
        });
        rzp.open();
      } else if (data.activated) {
        setActivePlan(planId);
        setStatusMessage(
          `Sandbox mode: Activated "${data.plan.name}" locally (configure RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in .env.local for live UPI/Cards).`
        );
      } else {
        setStatusMessage(data.error || 'Checkout failed');
      }
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
          <CreditCard className="h-3.5 w-3.5 mr-1" />
          Razorpay UPI / Cards + Sandbox Mode
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
          UGC NET Paper 1 Plans & Cohort Licensing
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Start free with diagnostic sequencing; unlock the full verified PYQ bank, bilingual notes, or multi-student mentor analytics.
        </p>
      </div>

      {statusMessage && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm font-medium text-emerald-900 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier) => {
          const isCurrent = activePlan === tier.id;
          return (
            <Card
              key={tier.id}
              className={cn(
                'flex flex-col justify-between',
                tier.featured && 'border-blue-500 shadow-md ring-1 ring-blue-500/20'
              )}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={tier.featured ? 'default' : 'outline'}>{tier.badge}</Badge>
                  {isCurrent && (
                    <Badge variant="published" className="text-[11px]">Active Plan</Badge>
                  )}
                </div>
                <CardTitle className="text-xl mt-2 flex items-center gap-2">
                  {tier.id === 'institute_batch' ? (
                    <Users className="h-5 w-5 text-amber-600" />
                  ) : (
                    <Sparkles className="h-5 w-5 text-blue-600" />
                  )}
                  {tier.name}
                </CardTitle>
                <div className="pt-2">
                  <span className="text-3xl font-extrabold text-slate-900">{tier.price}</span>
                  <span className="text-xs text-slate-500 ml-1.5">{tier.period}</span>
                </div>
                <CardDescription className="sr-only">{tier.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 flex-1 flex flex-col justify-between">
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handleCheckout(tier.id)}
                  disabled={loadingPlan === tier.id || isCurrent}
                  variant={tier.featured ? 'default' : 'outline'}
                  className={cn('w-full', tier.featured && 'bg-blue-600 hover:bg-blue-700 text-white')}
                >
                  {isCurrent
                    ? 'Currently Active'
                    : loadingPlan === tier.id
                      ? 'Initializing Razorpay...'
                      : tier.id === 'free'
                        ? 'Switch to Free'
                        : 'Activate / Pay via Razorpay'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
