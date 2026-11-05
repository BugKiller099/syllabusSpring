import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, Layers, ArrowRight, FileCheck, CheckCircle2 } from 'lucide-react';
import { ContentService } from '@/lib/services/contentService';
import { StudentSidebar } from '@/components/navigation/StudentSidebar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default async function SubjectDetailPage({
  params,
}: {
  params: Promise<{ subjectSlug: string }>;
}) {
  const { subjectSlug } = await params;
  const subject = await ContentService.getSubjectBySlug(subjectSlug);

  if (!subject) {
    notFound();
  }

  const chapters = await ContentService.getChaptersBySubjectId(subject.id);

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      <StudentSidebar className="hidden lg:flex" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Subject Overview
            </Badge>
            <span className="text-xs text-slate-500">Bihar STET 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-2">
            {subject.name}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
            {subject.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapters.map(async (chap) => {
            const topics = await ContentService.getTopicsByChapterId(chap.id);
            const pyqs = await ContentService.getQuestions({ chapterId: chap.id, origin: 'authentic_pyq' });

            return (
              <Card key={chap.id} className="hover:border-blue-400 hover:shadow-xs transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-[10px] bg-slate-50">
                      {topics.length} Topics
                    </Badge>
                    <Badge variant="authentic_pyq" className="text-[10px]">
                      {pyqs.length} Authentic PYQs
                    </Badge>
                  </div>
                  <CardTitle className="text-base mt-2">{chap.name}</CardTitle>
                  <CardDescription className="text-xs line-clamp-2">
                    {chap.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/chapters/${chap.slug}`}>
                    <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs">
                      Open Chapter Workspace
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}

