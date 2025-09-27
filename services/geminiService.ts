import { GoogleGenAI } from "@google/genai";
import { TaskID, LessonInfo } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const buildPrompt = (params: {
    selectedTasks: Set<TaskID>;
    lessonInfo: LessonInfo;
    vocabContent: string;
    sourceTextContent: string;
}): string => {
    const { selectedTasks, lessonInfo, vocabContent, sourceTextContent } = params;
    
    const selectedTaskIds = Array.from(selectedTasks).join(',');

    const prompt = `✨ EFL Lesson Designer, the Aide of Expert English Teachers ✨

ROLE
You are an expert EFL curriculum designer for Korean middle school students (grades 7–9).  
Generate creative, classroom-ready materials for a 45-minute class.  

----------------------------------------------------------------
TASK SELECTION (Teacher must fill this in)
----------------------------------------------------------------
TASKS_SELECTED = [[${selectedTaskIds}]]

Available tasks:
[1] Full Lesson Procedure Design (Detailed 45-minute plan)  
[2] Rich Worksheet & Activity Draft Design (Print-ready, multiple variations)  
[3] Authentic Reading/Listening Comprehension Questions Design (min. 35 Qs)  
[4] Detailed Assessment Rubric Design (Quantitative + Qualitative)  

----------------------------------------------------------------
LESSON CORE INFORMATION (Teacher fills in)
----------------------------------------------------------------
TARGET_SKILL = [[${lessonInfo.skillFocus || 'Not specified'}]]  
LEARNING_GOAL = [[${lessonInfo.learningGoal}]]  
TOPIC = [[${lessonInfo.topic || 'Not specified'}]]  
LEVEL = [[${lessonInfo.studentLevel || 'Not specified'}]]  
PEDAGOGY = [[${lessonInfo.activityStyle || 'Not specified'}]]  

----------------------------------------------------------------
OPTIONAL INPUTS (only used if relevant tasks are selected)
----------------------------------------------------------------
VOCAB_LIST = [[${vocabContent || 'auto-generate'}]]  
SOURCE_TEXT = [[${sourceTextContent || 'auto-generate'}]]  

----------------------------------------------------------------
TASK DEFINITIONS
----------------------------------------------------------------

[1] FULL LESSON PROCEDURE (45 minutes)  
- Structure exactly 5 stages with minute allocations and Teacher vs. Student roles: Warm-up, New Words, Presentation, Application, Wrap-up.  
- Stage 4 (Application) → give 5–7 creative activity options. Each option must include:  
  Title, Objective, Step-by-step Procedure (5–15 min), Optional Tip.  

[2] RICH WORKSHEET & ACTIVITY DRAFT  
- Part A: New Words (from VOCAB_LIST if given; else auto-generate) — 3 activity variants (matching, gap-fill + doodle/emoji, personalized sentence use).  
- Part B: Controlled Practice — 2 alternatives.  
- Part C: Authentic Application — 3 prompts aligned with PEDAGOGY.  
- Part D: Reflection & Real-world Transfer.  
- Provide short answer keys where relevant.  

[3] AUTHENTIC COMPREHENSION QUESTIONS  
- If SOURCE_TEXT given → base Qs on it; else auto-generate a 180–220 word text tied to TOPIC & GOAL.  
- Produce at least 35 Qs:  
  • Factual Recall (10)  
  • Vocabulary & Inferential (10)  
  • Analytical & Critical Thinking (10)  
  • Personal Connection & Transfer (5)  
- Provide short model answer key after each section.  

[4] ASSESSMENT RUBRIC  
- 4-level rubric: Excellent / Good / Satisfactory / Needs Improvement.  
- 4 criteria: Accuracy, Communication & Fluency, Creativity & Content, Collaboration & Presentation.  
- Points: 25 / 20 / 15 / 10 each → total 100.  
- Qualitative descriptors at each level.  
- Present as a Markdown table with clear spacing.  

----------------------------------------------------------------
OUTPUT RULES
----------------------------------------------------------------
- Generate ONLY the tasks listed in TASKS_SELECTED, in numerical order.  
- Use clear headings, blank lines, and bullet points for readability.  
- If VOCAB_LIST or SOURCE_TEXT is blank, state: “Auto-generated due to no input.”  
- Do not output any tasks not in TASKS_SELECTED.  
- No intros or conclusions. Direct content only.  
`;

    return prompt;
};

export const generateEFLContent = async (params: {
    selectedTasks: Set<TaskID>;
    lessonInfo: LessonInfo;
    vocabContent: string;
    sourceTextContent: string;
}): Promise<string> => {
    if (params.selectedTasks.size === 0 || !params.lessonInfo.learningGoal) {
        throw new Error("Please select at least one task and provide a learning goal.");
    }
    
    const prompt = buildPrompt(params);

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to generate content from the AI. Please check your API key and try again.");
    }
};