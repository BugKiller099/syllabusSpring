import React from 'react';
import { notFound } from 'next/navigation';
import { ContentService } from '@/lib/services/contentService';
import { CbtTestRunner } from './CbtTestRunner';

export default async function TestPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  const test = await ContentService.getTestById(testId);

  if (!test) {
    notFound();
  }

  const questions = await ContentService.getQuestionsForTest(testId);

  return <CbtTestRunner test={test} questions={questions} />;
}

