const STORAGE_KEY_LESSONS = 'curriculumcraft_lessons';
const STORAGE_KEY_SCHEDULE = 'curriculumcraft_schedule';

// Seed initial data so the dashboard is not completely blank on first load!
const SEED_LESSONS = [
  {
    id: 'seed-1',
    title: 'Introduction to Photosynthesis',
    subject: 'Science',
    grade: 'Middle School (6-8)',
    duration: 60,
    style: 'Inquiry-Based',
    standards: ['MS-LS1-6 (Matter & Energy in Photosynthesis)'],
    objectives: 'Students will be able to explain the chemical equation of photosynthesis and describe the role of chlorophyll in trapping solar energy.',
    materials: ['Fresh green leaves', 'Beakers', 'Isopropyl alcohol', 'Hot plate', 'Iodine solution', 'Safety goggles'],
    warmup: 'Show students a healthy plant and a wilted plant. Ask: "Where does a plant get its mass? Soil, water, or air?" Have them discuss in pairs for 3 minutes and write their hypothesis on a sticky note.',
    instruction: '1. Present the concept of chemical equations: Carbon Dioxide + Water + Light -> Glucose + Oxygen.\n2. Introduce chloroplasts and chlorophyll. Use a visual diagram showing light absorption.\n3. Demonstrate that leaves produce starch (glucose storage) through photosynthesis using a pre-recorded video or a quick live demonstration showing iodine starch test on leaf segments.',
    practice: 'Guided: Hand out the "Chloroplast Blueprint" worksheet. Students label the structure of a chloroplast (thylakoid, stroma) in groups of two.\nIndependent: Students complete the Photosynthesis Flowchart, mapping the inputs (reactors) and outputs (products) of the light-dependent and light-independent reactions.',
    assessment: 'A 5-question exit ticket. Question 1: What is the main pigment involved in photosynthesis? Question 2: Write the simplified word equation. Question 3: Explain why plants are called producers.',
    accommodations: 'Visual learners: Use color-coded molecule models.\nKinesthetic learners: Have students act out the role of carbon, hydrogen, and oxygen atoms combining.\nELL: Provide a multilingual glossary of key terms (chlorophyll, stroma, stomata, producer).',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
  },
  {
    id: 'seed-2',
    title: 'The Pythagorean Theorem in Real Life',
    subject: 'Mathematics',
    grade: 'Middle School (6-8)',
    duration: 45,
    style: 'Direct Instruction',
    standards: ['CCSS.MATH.CONTENT.8.G.B.7'],
    objectives: 'Students will be able to apply the Pythagorean theorem (a² + b² = c²) to calculate unknown side lengths of right triangles in practical word problems.',
    materials: ['Grid paper', 'Rulers', 'Calculators', 'Pythagorean application worksheet'],
    warmup: 'Draw a right triangle on the board with sides 3 and 4. Ask: "Can we find the length of the diagonal side without measuring? How?" Allow 5 minutes for brainstorming.',
    instruction: '1. Introduce the formula a² + b² = c². Highlight that it only works for right triangles.\n2. Define legs (a, b) and hypotenuse (c - the side opposite the right angle, always the longest).\n3. Work through two examples: finding hypotenuse (e.g., legs 5 and 12) and finding a missing leg (e.g., leg 8, hypotenuse 10).',
    practice: 'Guided: Students work in pairs to solve three word problems (e.g., a ladder leaning against a wall).\nIndependent: Students solve the "Triangle Traps" worksheet containing 5 real-world scenarios, showing all calculation steps.',
    assessment: 'Students write the Pythagorean theorem, label a right-angle triangle, and solve one problem: "A TV screen is measured diagonally. If it is 12 inches tall and 16 inches wide, what is its diagonal size?"',
    accommodations: 'Struggling learners: Use pre-cut square grids (3x3, 4x4, 5x5) to physically assemble right triangles.\nAdvanced learners: Prove the theorem using algebraic rearrangement of triangles.\nELL: Highlight key terms (hypotenuse, legs, diagonal, square root).',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
  }
];

const SEED_SCHEDULE = {
  '1': 'seed-1', // Monday period 1
  '8': 'seed-2', // Tuesday period 1
};

export const getSavedLessons = () => {
  const lessons = localStorage.getItem(STORAGE_KEY_LESSONS);
  if (!lessons) {
    localStorage.setItem(STORAGE_KEY_LESSONS, JSON.stringify(SEED_LESSONS));
    return SEED_LESSONS;
  }
  return JSON.parse(lessons);
};

export const saveLesson = (lesson) => {
  const lessons = getSavedLessons();
  const index = lessons.findIndex((l) => l.id === lesson.id);
  
  if (index >= 0) {
    lessons[index] = { ...lessons[index], ...lesson, updatedAt: new Date().toISOString() };
  } else {
    lessons.push({
      ...lesson,
      id: lesson.id || 'lesson-' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    });
  }
  
  localStorage.setItem(STORAGE_KEY_LESSONS, JSON.stringify(lessons));
  return lessons;
};

export const deleteLesson = (id) => {
  const lessons = getSavedLessons();
  const filtered = lessons.filter((l) => l.id !== id);
  localStorage.setItem(STORAGE_KEY_LESSONS, JSON.stringify(filtered));
  
  // Also clean up schedule
  const schedule = getSchedule();
  const updatedSchedule = {};
  Object.keys(schedule).forEach(key => {
    if (schedule[key] !== id) {
      updatedSchedule[key] = schedule[key];
    }
  });
  localStorage.setItem(STORAGE_KEY_SCHEDULE, JSON.stringify(updatedSchedule));
  
  return filtered;
};

export const getSchedule = () => {
  const schedule = localStorage.getItem(STORAGE_KEY_SCHEDULE);
  if (!schedule) {
    localStorage.setItem(STORAGE_KEY_SCHEDULE, JSON.stringify(SEED_SCHEDULE));
    return SEED_SCHEDULE;
  }
  return JSON.parse(schedule);
};

export const saveSchedule = (schedule) => {
  localStorage.setItem(STORAGE_KEY_SCHEDULE, JSON.stringify(schedule));
};
