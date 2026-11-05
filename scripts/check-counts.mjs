import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(url, key);

async function main() {
  const { data: questions, error } = await supabase
    .from('questions')
    .select(`
      id,
      topics(
        name,
        chapters(
          name,
          subjects(
            name,
            exam_papers(name)
          )
        )
      )
    `);

  if (error) {
    console.error('Error:', error);
    return;
  }

  const breakdown = {};
  questions.forEach(q => {
    const paper = q.topics?.chapters?.subjects?.exam_papers?.name || 'Unknown Paper';
    const sub = q.topics?.chapters?.subjects?.name || 'Unknown Subject';
    const chap = q.topics?.chapters?.name || 'Unknown Chapter';

    const key = `${paper} > ${sub} > ${chap}`;
    breakdown[key] = (breakdown[key] || 0) + 1;
  });

  console.log(`=== Total Questions in Live DB: ${questions.length} ===`);
  for (const [k, v] of Object.entries(breakdown).sort()) {
    console.log(`[${v} Qs] ${k}`);
  }
}

main();
