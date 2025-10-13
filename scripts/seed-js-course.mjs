import { createClient } from '@supabase/supabase-js';

// Read env vars. Provide multiple names for convenience.
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_KEY environment variables.');
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_KEY (recommended) or SUPABASE_KEY before running this script.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const coursePayload = {
  title: 'JavaScript Fundamentals',
  description: 'Learn core JavaScript concepts: variables, functions, scope, arrays, objects, and async programming.',
  total_lessons: 5,
};

const lessonsPayload = [
  { title: 'Introduction & Setup', order: 1, content: 'What is JavaScript? Setting up your environment and a first script.' },
  { title: 'Variables & Types', order: 2, content: 'var, let, const, primitives, and type conversions.' },
  { title: 'Functions & Scope', order: 3, content: 'Function declarations, expressions, arrow functions, and scope/closures.' },
  { title: 'Arrays & Objects', order: 4, content: 'Working with arrays, array methods, and objects.' },
  { title: 'Async JavaScript', order: 5, content: 'Callbacks, Promises, async/await, and error handling.' },
];

async function seed() {
  try {
    console.log('Checking for existing course...');
    const { data: existing, error: fetchErr } = await supabase
      .from('courses')
      .select('*')
      .eq('title', coursePayload.title)
      .limit(1);

    if (fetchErr) {
      console.warn('Warning: could not query courses table. The table may not exist or your key lacks permissions.');
      console.warn(fetchErr.message || fetchErr);
    }

    if (existing && existing.length > 0) {
      const course = existing[0];
      console.log(`Course already exists with id=${course.id}. Skipping course insert.`);
      await tryInsertLessons(course.id);
      return;
    }

    console.log('Inserting course...');
    const { data: insertedCourse, error: insertErr } = await supabase
      .from('courses')
      .insert(coursePayload)
      .select()
      .single();

    if (insertErr) {
      console.error('Failed to insert course:', insertErr.message || insertErr);
      process.exit(1);
    }

    console.log('Inserted course id=', insertedCourse.id);
    await tryInsertLessons(insertedCourse.id);
  } catch (err) {
    console.error('Unexpected error while seeding:', err);
    process.exit(1);
  }
}

async function tryInsertLessons(courseId) {
  try {
    // Check if lessons table exists and whether lessons already exist for this course
    const { data: existingLessons, error: existingErr } = await supabase
      .from('lessons')
      .select('*')
      .eq('course_id', courseId)
      .limit(1);

    if (existingErr) {
      console.warn('Could not query lessons table. Skipping lessons insert. If you want lessons, create a `lessons` table with columns (id, course_id, title, content, order).');
      console.warn(existingErr.message || existingErr);
      return;
    }

    if (existingLessons && existingLessons.length > 0) {
      console.log('Lessons already exist for this course. Skipping lessons insert.');
      return;
    }

    console.log('Inserting lessons...');
    const lessonsToInsert = lessonsPayload.map((l) => ({ ...l, course_id: courseId }));
    const { data: insertedLessons, error: insertLessonsErr } = await supabase
      .from('lessons')
      .insert(lessonsToInsert)
      .select();

    if (insertLessonsErr) {
      console.error('Failed to insert lessons:', insertLessonsErr.message || insertLessonsErr);
      return;
    }

    console.log(`Inserted ${insertedLessons.length} lessons for course ${courseId}`);
  } catch (err) {
    console.error('Unexpected error while inserting lessons:', err);
  }
}

seed();
