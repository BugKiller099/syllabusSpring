import React from 'react';
import Link from 'next/link';
import { GraduationCap, ArrowRight, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ContentService } from '@/lib/services/contentService';

export default async function ExamsPage() {
  const exams = await ContentService.getExams();

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <Badge variant="outline" className="text-blue-700 bg-blue-50 border-blue-200">
            Exam Catalog
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mt-2">
            Target Examination Selection
          </h1>
          <p className="text-slate-600 mt-1 text-sm max-w-2xl">
            SyllabusSpring offers structured, chapter-first preparation. Select your target exam to access authentic PYQs, revision notes, and full-length CBT mocks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exams.map(async (exam) => {
            const papers = await ContentService.getPapersByExamId(exam.id);

            return (
              <Card key={exam.id} className="hover:shadow-md transition-shadow border-slate-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="published">Enrolling & Active</Badge>
                    <span className="text-xs text-slate-400 font-medium">BSEB Official Syllabus</span>
                  </div>
                  <CardTitle className="text-xl mt-2 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                    {exam.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {exam.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg bg-slate-50 p-3 border border-slate-100 space-y-1.5 text-xs text-slate-600">
                    <div className="font-semibold text-slate-800">Available Papers:</div>
                    {papers.map((p) => (
                      <div key={p.id} className="flex items-center gap-1.5">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{p.name} ({p.total_marks} Marks / {p.duration_minutes} Mins)</span>
                      </div>
                    ))}
                  </div>

                  <Link href={`/exams/${exam.slug}`} className="block">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Enter Syllabus & Topics
                      <ArrowRight className="h-4 w-4 ml-1.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

