// File: generator.js
// Dynamic Lesson Generation Engine

const SUBJECT_TEMPLATES = {
  Science: {
    standards: ['NGSS.MS-LS1-1', 'NGSS.HS-PS1-2', 'NGSS.ES3-1'],
    materials: ['Lab notebooks', 'Projector', 'Safety goggles', 'Vocabulary worksheet', 'Experiment sheets'],
    objectives: (topic) => `Students will be able to explain the core mechanisms of ${topic}, identify the key variables or factors involved, and construct a logical hypothesis about its physical effects.`,
    warmup: (topic) => `Show a 2-minute video clip showing a surprising phenomenon of ${topic}. Ask students to write down two questions on their sticky notes: "What did I observe?" and "Why does this happen?"`,
    instruction: (topic) => `1. Direct Instruction: Define ${topic} using diagrammatic slides. Explain its foundational variables, chemical/physical formulas, and historical context.\n2. Guided Practice: Conduct a live simulation or step-by-step group breakdown of a standard ${topic} reaction/process. Pause to ask conceptual checkpoint questions.\n3. Wrap-up: Summarize how this concepts fits into the broader field of scientific inquiry.`,
    practice: (topic) => `Guided: Students collaborate in trios to complete a structured analysis chart of a ${topic} case study.\nIndependent: Students complete a lab follow-up worksheet, mapping experimental controls to variables.`,
    assessment: (topic) => `An exit ticket with 3 questions: 1) State the scientific definition of ${topic}. 2) Give one real-life example of how it operates in nature. 3) What is one question you still have?`,
    accommodations: (topic) => `Visual: High-contrast diagram overlays and interactive 3D models.\nKinesthetic: Physical card-sorting activities representing steps in ${topic}.\nELL: Simplified science glossary with visual aids.`
  },
  Mathematics: {
    standards: ['CCSS.MATH.8.EE.C.7', 'CCSS.MATH.HSG.SRT.C.8', 'CCSS.MATH.6.RP.A.3'],
    materials: ['Calculators', 'Graph paper', 'Rulers', 'Formula sheet handouts', 'Mini whiteboards'],
    objectives: (topic) => `Students will be able to define the rules of ${topic}, state the main formula or algorithm, and solve mathematical and real-world word problems using this method with 80% accuracy.`,
    warmup: (topic) => `Write a simple puzzle or trick question related to ${topic} on the board. Give students 3 minutes to solve it individually on a scratch paper, then compare solutions with their seat neighbor.`,
    instruction: (topic) => `1. Concept building: Introduce the core formula or rule governing ${topic} with a simple geometric or algebraic proof.\n2. We Do: Work through three distinct levels of complexity on the board as a class, detailing how to check answers.\n3. Critical Thinking: Show a common mathematical error in solving ${topic} and have students find and correct the mistake.`,
    practice: (topic) => `Guided: Pair-programming or peer-tutoring worksheet where students take turns explaining their steps for solving ${topic} problems.\nIndependent: 10 targeted practice problems varying in complexity from simple computational to abstract.`,
    assessment: (topic) => `A quiz containing 5 questions: 2 basic computation questions, 2 word problems applying ${topic} to practical situations, and 1 reflection explaining their problem-solving steps.`,
    accommodations: (topic) => `Scaffolding: Provide a step-by-step checklist card showing the solver algorithm.\nAdvanced: Challenge problems that combine ${topic} with geometry or logic.\nELL: Color-coded math operations.`
  },
  // We expand English Language Arts into sub-types if `customNotes` contains flags, or we merge a highly robust ELA template
  'English Language Arts': {
    standards: ['CCSS.ELA-LITERACY.RL.8.1', 'CCSS.ELA-LITERACY.W.9-10.2', 'CCSS.ELA-LITERACY.L.7.3', 'CCSS.ELA-LITERACY.SL.8.1'],
    materials: ['Selected reading passages', 'Highlighters (3 colors)', 'Syntax/Grammar workbooks', 'Graphic organizers (Venn diagrams, plot mountains)', 'Peer review rubrics'],
    objectives: (topic) => `Students will be able to dissect the structural and thematic elements of ${topic}, evaluate authorial intent and rhetoric, and synthesize their understanding into a coherent, evidence-based written response.`,
    warmup: (topic) => `**Quick Write / Hook:** Display a provocative quote or a vivid, grammar-rich sentence related to ${topic}. Have students spend 5 minutes correcting the sentence, identifying its literary devices, or arguing for/against the quote's premise.`,
    instruction: (topic) => `1. Contextualize & Define: Introduce ${topic}. If it's literature, discuss the historical era and author. If it's grammar/writing, define the structural rules clearly on the board.\n2. Close Reading / Modeling: Project a text snippet. Think aloud as you annotate the text for imagery, syntax, or rhetorical devices, showing students HOW an expert reads.\n3. Deconstruction: Break down the mechanics of the author's choices—why use this word instead of that? How does the structure impact the tone?`,
    practice: (topic) => `Guided: "Pass-the-Paper" analysis. Groups of 4 each tackle a different paragraph or grammar rule regarding ${topic}, annotating it together, then presenting their findings to the class.\nIndependent: Students draft a creative vignette or an analytical paragraph applying ${topic}, ensuring they embed at least two direct quotes or employ the specific syntax rules taught.`,
    assessment: (topic) => `Formative: A brief reflection paragraph where students identify their strongest piece of evidence/writing related to ${topic} and explain why it is effective. Summative: A 5-question comprehension and application check.`,
    accommodations: (topic) => `Reading: Provide tiered texts (varying Lexile levels) covering the same theme.\nWriting: Supply sentence stems and paragraph frames (e.g., "The author employs [device] to demonstrate...").\nELL/ESL: Side-by-side translated glossaries for idioms, and explicit instruction on cultural nuances in the text.`
  },
  'History & Social Studies': {
    standards: ['CCSS.ELA-LITERACY.RH.6-8.7', 'NCSS.D2.His.1.6-8', 'CCSS.ELA-LITERACY.RH.9-10.2'],
    materials: ['Primary source document packets', 'Map printouts', 'Timeline handouts', 'Chart paper'],
    objectives: (topic) => `Students will be able to identify the historical causes of ${topic}, analyze primary sources from different perspectives, and discuss the short- and long-term socio-political impacts.`,
    warmup: (topic) => `Display a historical painting or photograph depicting ${topic}. Ask students to write down three things they notice, two things they infer, and one question they want to ask.`,
    instruction: (topic) => `1. Narrative Lecture: Walk through the timeline leading up to ${topic}. Connect the events to global shifts.\n2. Source Analysis: Model how to evaluate a primary source for bias, intent, and historical context.\n3. Discussion: Debate the complex motives of historical figures involved in this event.`,
    practice: (topic) => `Guided: Students analyze a primary document in pairs using a structured SOAPSTone (Speaker, Occasion, Audience, Purpose, Subject, Tone) grid.\nIndependent: Create a timeline mapping 5 major turning points of ${topic} and write a short explanation of each.`,
    assessment: (topic) => `A written exit ticket: "List two primary causes of ${topic} and explain how this event changed the daily lives of citizens."`,
    accommodations: (topic) => `Visual: Detailed color maps showing troop movements, trade routes, or border shifts.\nScaffolding: Guided reading questions accompanying the primary documents.\nELL: Timeline using cartoon/pictographic markers.`
  },
  'Arts & Music': {
    standards: ['National Arts Standards.VA:Cr1.1', 'National Music Standards.MU:Pr4.2'],
    materials: ['Art journals', 'Sketching pencils', 'Watercolor supplies / Musical instruments', 'Artist/Composer biography prints'],
    objectives: (topic) => `Students will be able to describe the stylistic elements of ${topic}, apply the technique using appropriate artistic mediums or instruments, and constructively critique peers' work.`,
    warmup: (topic) => `Play a musical track or show an artwork representing ${topic}. Ask students to sketch whatever comes to mind in their journals for 4 minutes, focusing on emotion and style.`,
    instruction: (topic) => `1. Technical Demonstration: Show how to hold the brush/instrument or outline forms for ${topic}.\n2. Context: Explain the art movement or musical era that popularized this approach.\n3. Skill Practice: Demonstrate common mistakes to avoid and how to correct them.`,
    practice: (topic) => `Guided: Students practice the basic hand posture or brushstrokes of ${topic} with direct, individual teacher feedback.\nIndependent: Students create a mini-composition or sketch applying the specific technique.`,
    assessment: (topic) => `Peer gallery walk: Students display their creations and write one constructive feedback note on a peer's work using the criteria discussed.`,
    accommodations: (topic) => `Physical: Ergonomic tools or modified instruments.\nChoice: Allow students to choose between three different subjects or tempos.\nELL: Demonstration-heavy instruction with minimal jargon.`
  }
};

// Sub-specialties for ELA for dynamic modification
const ELA_SPECIALTIES = {
  'Literature Analysis': {
    adjust: (plan, topic) => {
      plan.objectives = `Students will trace character development, thematic arcs, and structural choices in texts related to ${topic}. They will formulate a defensible thesis based on textual evidence.`;
      plan.instruction = `1. **Thematic Intro**: Discuss the cultural and historical era surrounding the text.\n2. **Close Reading**: Read a pivotal excerpt together. Map the protagonist's internal conflict versus the external plot.\n3. **Literary Devices**: Highlight symbols, motifs, and foreshadowing in the passage.`;
      plan.practice = `Guided: In pairs, complete a 'Character Motivation Chart' tracing actions to desires.\nIndependent: Write a TEA (Topic, Evidence, Analysis) paragraph answering a prompt about the theme.`;
      return plan;
    }
  },
  'Grammar & Syntax': {
    adjust: (plan, topic) => {
      plan.objectives = `Students will master the rules of ${topic}, identify its usage in authentic texts, and correctly apply it in their own original sentences to improve writing clarity.`;
      plan.instruction = `1. **Rule Introduction**: Clearly define the mechanics of ${topic} with simple, contrasting examples (correct vs incorrect).\n2. **Syntax Surgery**: Display a flawed paragraph. Walk through correcting it as a class, explaining the 'why' behind each rule.\n3. **Effect on Tone**: Discuss how mastering this grammar rule allows writers to shift tone and pacing.`;
      plan.practice = `Guided: Whiteboard races. The teacher calls out a sentence; pairs race to write it correctly on their whiteboards using ${topic}.\nIndependent: A workbook exercise shifting sentences from passive to active, or applying the targeted syntax rule to combine sentences.`;
      return plan;
    }
  },
  'Creative Writing': {
    adjust: (plan, topic) => {
      plan.objectives = `Students will utilize sensory details, dynamic pacing, and show-don't-tell techniques to draft an original piece focused on ${topic}.`;
      plan.instruction = `1. **Mentor Text**: Analyze a short, masterful piece of writing that excels at ${topic}.\n2. **The 'Show, Don't Tell' Rule**: Demonstrate how to transform flat telling sentences into vivid showing sentences.\n3. **Brainstorming**: Guide a class web-mapping session to generate visceral vocabulary and sensory details.`;
      plan.practice = `Guided: 10-minute speed-writing session focusing purely on generating ideas without editing.\nIndependent: Students expand their speed-draft into a structured narrative scene, highlighting their use of imagery.`;
      return plan;
    }
  },
  'ESL / EFL': {
    adjust: (plan, topic) => {
      plan.objectives = `Students will acquire key vocabulary related to ${topic}, practice pronunciation, and utilize target sentence frames to express their ideas orally and in writing.`;
      plan.instruction = `1. **Vocabulary Building**: Present target words using Total Physical Response (TPR) and clear images.\n2. **Choral Reading**: Practice pronunciation and intonation by reading a short dialogue aloud together.\n3. **Grammar in Context**: Introduce the sentence frame needed to discuss ${topic} (e.g., "I think that... because...").`;
      plan.practice = `Guided: Role-play. Students pair up to practice dialogues using the new vocabulary and sentence frames.\nIndependent: Fill-in-the-blank cloze activity and writing three original sentences about their own experiences using the target words.`;
      return plan;
    }
  }
};

const PEDAGOGICAL_MODIFIERS = {
  'Inquiry-Based': {
    title: 'Inquiry Focus',
    adjust: (plan) => {
      plan.warmup = `**Inquiry Launch:** Rather than telling students the answers, present this puzzle: "Why do you think ${plan.title} behaves this way?" Allow students 8 minutes to run initial brainstorms.`;
      plan.instruction = `1. Student Investigation: Give groups raw data or setups related to ${plan.title}. They analyze it to find patterns.\n2. Guided Debrief: The teacher gathers the class and guides them to discover the definitions/rules themselves.\n3. Concept Matching: Formalize definitions only after students have struggled with the concept.`;
      return plan;
    }
  },
  'Project-Based': {
    title: 'Project Focus',
    adjust: (plan) => {
      plan.objectives += ` Additionally, students will collaborate on a small product (e.g., prototype, poster, presentation outline) that applies this concept to solve a mock community problem.`;
      plan.practice = `Guided: Groups plan their project milestones and outline their design constraints.\nIndependent: Students draft their individual contributions or sketches of the project's components.`;
      return plan;
    }
  },
  'Gamified / Interactive': {
    title: 'Gamified Focus',
    adjust: (plan) => {
      plan.warmup = `**Level 1 Intro:** Create a 5-minute competitive trivia or flashcard battle where student teams review prerequisites.`;
      plan.practice = `Guided: "Quest Time!" Students work in guild teams (groups of 3) to solve tasks, gaining 'XP' points for each correct step.\nIndependent: Complete a "Solo Dungeon Run" (worksheet) where tasks are structured as levels of increasing difficulty.`;
      return plan;
    }
  },
  'Discussion-Based / Collaborative': {
    title: 'Collaborative Focus',
    adjust: (plan) => {
      plan.warmup = `**Discussion Prompt:** Introduce a controversial question or open dilemma about ${plan.title}. Students take a stand on opposite sides of the room.`;
      plan.instruction = `1. Shared Reading: Read text or data together.\n2. Socratic Circle: Arrange desks in a circle. Conduct a Socratic discussion with student-led question prompts.\n3. Teacher Facilitation: Intervene only to prompt deeper reasoning.`;
      plan.practice = `Guided: Structured debate or "Think-Pair-Share" comparing opinions on ${plan.title}.\nIndependent: Reflection journal summarizing how a classmate's point of view changed or refined their understanding.`;
      return plan;
    }
  },
  'Direct Instruction': {
    title: 'Direct Instruction Focus',
    adjust: (plan) => plan // standard flow
  }
};

export const generateWorksheet = (lesson) => {
  const isMath = lesson.subject === 'Mathematics';
  const isScience = lesson.subject === 'Science';
  const isEla = lesson.subject === 'English Language Arts';
  
  let sectionA = '';
  let sectionB = '';
  
  if (isMath) {
    sectionA = `1. Solve for the unknown value in the basic equation:\n   _____________________________________\n2. Find the missing element using the formula introduced today:\n   _____________________________________\n3. Compute the value when the input is doubled:\n   _____________________________________\n4. Check your answer by showing inverse operations:\n   _____________________________________`;
    sectionB = `Scenario: A builder needs to design a ramp. The height is 5 units and the length along the ground is 12 units. How long must the diagonal ramp surface be?\n\nYour Work (Show all equations):\n\n\n\n\nFinal Answer: _________________`;
  } else if (isScience) {
    sectionA = `1. Match the term with its scientific definition:\n   [  ] Reactor / Input      A. The pigment absorbing solar energy\n   [  ] Product / Output      B. The starting ingredients in a reaction\n   [  ] Chlorophyll          C. The resulting elements synthesized\n2. True or False: This scientific process occurs in non-living environments.\n   Answer: ________`;
    sectionB = `Observation Question: Explain what would happen to this system if the primary source of thermal or solar energy was removed for 48 hours. Support your answer with concepts from today's lesson.\n\nYour Explanation:\n\n\n\n\n`;
  } else if (isEla) {
    if (lesson.elaSubtopic === 'Grammar & Syntax') {
      sectionA = `1. Identify the grammatical error in this sentence and correct it:\n   "The dog, who was running fast dropped it's bone."\n   _____________________________________\n2. Combine these two sentences using a dependent clause:\n   "It was raining. We stayed inside."\n   _____________________________________`;
      sectionB = `Application: Write a 4-sentence paragraph describing a stormy night. You must include at least two complex sentences and one use of the passive voice. Highlight your grammatical choices.\n\nYour Writing:\n\n\n\n\n`;
    } else if (lesson.elaSubtopic === 'Creative Writing') {
      sectionA = `1. Change this "telling" sentence into a "showing" sentence:\n   "He was very angry."\n   _____________________________________\n2. List three sensory details associated with a bustling city street:\n   1. __________  2. __________  3. __________`;
      sectionB = `Creative Prompt: Write a short scene (150 words) about a character discovering a hidden door. Focus entirely on pacing and sensory language. Do not use the words "happy", "sad", or "scared".\n\nYour Scene:\n\n\n\n\n`;
    } else if (lesson.elaSubtopic === 'ESL / EFL') {
      sectionA = `1. Fill in the blank with the correct vocabulary word:\n   "I usually ________ my homework after dinner." (do / make)\n2. Match the idiom to its meaning:\n   [ ] Break the ice       A. To feel sick\n   [ ] Under the weather   B. To start a conversation`;
      sectionB = `Speaking / Writing Practice: Using the sentence frames from today, write a short dialogue between two friends planning a weekend trip.\n\nDialogue:\nPerson A: ________________________________\nPerson B: ________________________________\nPerson A: ________________________________\nPerson B: ________________________________`;
    } else {
      sectionA = `1. Identify the main literary or rhetorical device used in the text:\n   _____________________________________\n2. Write down one quote from the character that showcases their primary conflict:\n   _____________________________________\n3. Define the mood of the passage in three words:\n   _____________________________________`;
      sectionB = `Analytical Prompt: Write a 4-sentence paragraph explaining how the author develops the theme of "${lesson.title}" in the text. Use at least one direct quote and circle your vocabulary terms.\n\nYour Writing:\n\n\n\n\n`;
    }
  } else {
    sectionA = `1. Identify the primary factor or event that catalyzed this change:\n   _____________________________________\n2. Name two major figures involved and outline their differing points of view:\n   _____________________________________\n3. What year or period did this event culminate, and what was the immediate result?:\n   _____________________________________`;
    sectionB = `Critical Reflection: In what ways do the consequences of this historical event or art movement continue to influence our modern societies, beliefs, or art styles today?\n\nYour Argument:\n\n\n\n\n`;
  }

  return {
    title: `STUDENT WORKSHEET: ${lesson.title}`,
    subject: lesson.subject,
    grade: lesson.grade,
    instructions: "Complete all questions carefully. Show your working and write in full sentences where required.",
    section1Name: "Part 1: Concept Mastery & Recall",
    section1Content: sectionA,
    section2Name: "Part 2: Real-World Application & Extended Writing",
    section2Content: sectionB
  };
};

export const generateQuiz = (lesson) => {
  const isMath = lesson.subject === 'Mathematics';
  const isScience = lesson.subject === 'Science';
  const isEla = lesson.subject === 'English Language Arts';
  
  let q1, q2, q3, q4;
  
  if (isMath) {
    q1 = { question: "Which of the following describes the correct order of operations or variables in this equation?", options: ["Multiply first, then add", "Add first, then square", "Solve parentheses, then exponents", "Subtract from right to left"], answer: "Solve parentheses, then exponents" };
    q2 = { question: "If we double the dimensions, what happens to the squared properties?", options: ["They double", "They stay constant", "They quadruple", "They are cut in half"], answer: "They quadruple" };
    q3 = { question: "Which formula is central to solving right-angle problems?", options: ["y = mx + b", "a² + b² = c²", "d = rt", "A = lw"], answer: "a² + b² = c²" };
    q4 = { question: "What is the square root of 225?", options: ["12", "15", "25", "50"], answer: "15" };
  } else if (isScience) {
    q1 = { question: "What chemical or physical unit is the primary input in this system?", options: ["Hydrogen gas", "Carbon dioxide & Water", "Nitrogen compound", "Methane molecules"], answer: "Carbon dioxide & Water" };
    q2 = { question: "In which cellular organelle does this process primarily take place?", options: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], answer: "Chloroplast" };
    q3 = { question: "What is the primary role of a pigment molecule?", options: ["To absorb solar radiation", "To store glucose", "To pump water", "To split oxygen"], answer: "To absorb solar radiation" };
    q4 = { question: "Which gas is released as a byproduct during this reaction?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], answer: "Oxygen" };
  } else if (isEla) {
    if (lesson.elaSubtopic === 'Grammar & Syntax') {
      q1 = { question: "Which sentence correctly uses a semicolon?", options: ["I went to the store; to buy milk.", "She loves reading; however, he prefers movies.", "Because it was raining; we stayed inside.", "Apples are sweet; but lemons are sour."], answer: "She loves reading; however, he prefers movies." };
      q2 = { question: "Identify the tense: 'They will have finished the project by tomorrow.'", options: ["Future perfect", "Present perfect", "Simple future", "Past continuous"], answer: "Future perfect" };
      q3 = { question: "What is the dangling modifier in this sentence? 'Walking down the street, the trees were beautiful.'", options: ["the trees", "Walking down the street", "were beautiful", "None of the above"], answer: "Walking down the street" };
      q4 = { question: "Which word is an adverb?", options: ["Quick", "Quickness", "Quickly", "Quicken"], answer: "Quickly" };
    } else {
      q1 = { question: `What is the primary theme or purpose behind the study of "${lesson.title}"?`, options: ["Evaluating structural integrity", "Analyzing human motivation & evidence", "Measuring historical speeds", "Determining mechanical leverage"], answer: "Analyzing human motivation & evidence" };
      q2 = { question: "Which of the following is considered a primary source of evidence in literature?", options: ["An author's biography", "A direct quote from the novel's protagonist", "A SparkNotes summary", "A critical essay on the text"], answer: "A direct quote from the novel's protagonist" };
      q3 = { question: "What tone is most likely present when expressing structural conflict?", options: ["Playful and humorous", "Objective and scientific", "Tense, formal, or argumentative", "Joyful and celebratory"], answer: "Tense, formal, or argumentative" };
      q4 = { question: "Which term describes the main claim or argument of an essay or study?", options: ["Supporting detail", "Hypothesis marker", "Thesis statement", "Refutation clause"], answer: "Thesis statement" };
    }
  } else {
    q1 = { question: "Who was the primary figure driving this historical shift?", options: ["A monarch", "The general public", "A key revolutionary/thinker", "An opposing nation"], answer: "A key revolutionary/thinker" };
    q2 = { question: "What was the most immediate consequence of this event?", options: ["Economic collapse", "A shift in governance or policy", "Technological regression", "Cultural stagnation"], answer: "A shift in governance or policy" };
    q3 = { question: "Why is analyzing a primary source from this era challenging?", options: ["The language is too modern", "Authors often had distinct personal biases", "No records exist", "The events are fully objective"], answer: "Authors often had distinct personal biases" };
    q4 = { question: "How does this event connect to modern day society?", options: ["It has no connection", "It established legal/cultural precedents we still follow", "It proved that history repeats exactly", "It only affected one small region"], answer: "It established legal/cultural precedents we still follow" };
  }

  return {
    title: `POP QUIZ: ${lesson.title}`,
    questions: [q1, q2, q3, q4]
  };
};

export const generateSlides = (lesson) => {
  return [
    {
      slideNo: 1,
      title: lesson.title,
      subtitle: `${lesson.subject} | ${lesson.grade}`,
      points: [
        "Welcome Class! Take your seats.",
        "Grab your journal and look at the board.",
        "Objective: Learn how this concept shapes our world."
      ],
      notes: "Show the title slide. Guide students to copy the learning objectives into their notebooks."
    },
    {
      slideNo: 2,
      title: "The Big Picture: Why It Matters",
      subtitle: "Connecting the Dots",
      points: [
        "How is this topic relevant to everyday situations?",
        "Real-world application: We see this in industry, nature, culture, and art.",
        "Key question: What happens if we alter these variables?"
      ],
      notes: "Give a concrete example. (e.g., character actions, historical shifts, or scientific reactions)."
    },
    {
      slideNo: 3,
      title: "Core Concept Breakdown",
      subtitle: "The Key Formulas & Vocabulary",
      points: [
        "Primary Term #1: Define the core mechanism.",
        "Formula / Rules: Step-by-step math, analysis, or syntax.",
        "Critical elements to remember."
      ],
      notes: "Write the formula or key term on the board. Pause for questions. Check for understanding."
    },
    {
      slideNo: 4,
      title: "Guided Group Work",
      subtitle: "Let's Do It Together",
      points: [
        "Review the worksheet instructions.",
        "Form teams of 2 or 3.",
        "Goal: Solve the first 3 problems together.",
        "Ask for help if your team gets stuck!"
      ],
      notes: "Circulate around the room, supporting groups that struggle with the initial setup."
    },
    {
      slideNo: 5,
      title: "Summary & Exit Ticket",
      subtitle: "Checking Our Progress",
      points: [
        "Recap: What did we discover today?",
        "Exit Ticket: Answer the questions on your slip of paper.",
        "Hand it in at the door. Have a great day!"
      ],
      notes: "Collect the exit ticket. Use the results to adjust tomorrow's instruction."
    }
  ];
};

export const generateLessonPlan = (data) => {
  const { title, subject, grade, duration, style, customNotes, elaSubtopic, attachedFiles } = data;
  
  // Find base subject templates or fall back to Science
  const base = SUBJECT_TEMPLATES[subject] || SUBJECT_TEMPLATES['Science'];
  
  const lessonTitle = title || `A Study in ${subject}`;
  const standards = base.standards;
  
  // Construct plan
  let plan = {
    title: lessonTitle,
    subject,
    elaSubtopic,
    grade,
    duration: Number(duration) || 60,
    style,
    standards,
    attachedFiles: attachedFiles || [],
    objectives: base.objectives(lessonTitle),
    materials: base.materials,
    warmup: base.warmup(lessonTitle),
    instruction: base.instruction(lessonTitle),
    practice: base.practice(lessonTitle),
    assessment: base.assessment(lessonTitle),
    accommodations: base.accommodations(lessonTitle)
  };
  
  // If it's English and a subtopic is chosen, apply the ELA subtopic modifier
  if (subject === 'English Language Arts' && elaSubtopic && ELA_SPECIALTIES[elaSubtopic]) {
    plan = ELA_SPECIALTIES[elaSubtopic].adjust(plan, lessonTitle);
  }

  // Append custom notes and context context
  if (customNotes) {
    plan.objectives += `\n\n(Teacher Notes: ${customNotes})`;
  }
  
  if (attachedFiles && attachedFiles.length > 0) {
    plan.warmup += `\n\n*[Utilize attached context: ${attachedFiles.map(f => f.name).join(', ')}]*`;
  }
  
  // Adjust based on pedagogy style
  const modifier = PEDAGOGICAL_MODIFIERS[style];
  if (modifier) {
    plan = modifier.adjust(plan);
  }
  
  return plan;
};
