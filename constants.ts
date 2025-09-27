
import { Task, TaskID } from './types';

export const TASKS: Task[] = [
    { id: TaskID.LESSON_PROCEDURE, label: 'Full Lesson Procedure Design (Detailed 45-minute plan)' },
    { id: TaskID.WORKSHEET, label: 'Rich Worksheet & Activity Draft Design (Print-ready, multiple variations)' },
    { id: TaskID.COMPREHENSION_QUESTIONS, label: 'Authentic Reading/Listening Comprehension Questions Design (Multi-level & creative, min. 35 Qs)' },
    { id: TaskID.ASSESSMENT_RUBRIC, label: 'Detailed Assessment Rubric Design (Quantitative + Qualitative)' },
];

export const SKILL_FOCUS_OPTIONS = ["Vocabulary", "Grammar", "Function/Dialogue", "Reading Comprehension", "Writing", "Speaking", "Mixed"];
export const CONTEXT_TOPIC_OPTIONS = ["Culture & Traditions", "Travel & Leisure", "Global Citizenship", "Daily Life & Hobbies", "Health & Wellness", "Technology & Media", "Science & Nature", "Future & Career"];
export const STUDENT_LEVEL_OPTIONS = ["Level 1 (Beginner)", "Level 2 (Low Intermediate)", "Level 3 (Intermediate)", "Level 4 (High Intermediate)", "Level 5 (Advanced)"];
export const ACTIVITY_STYLE_OPTIONS = ["Role-play", "Board game", "Creative writing", "Project-based Learning (e.g., vlog script, campaign poster)", "Debate", "Quiz Show", "Collaborative Group Work"];
