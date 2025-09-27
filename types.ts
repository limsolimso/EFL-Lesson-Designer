
export enum TaskID {
    LESSON_PROCEDURE = 1,
    WORKSHEET = 2,
    COMPREHENSION_QUESTIONS = 3,
    ASSESSMENT_RUBRIC = 4,
}

export interface Task {
    id: TaskID;
    label: string;
}

export interface LessonInfo {
    skillFocus: string;
    learningGoal: string;
    topic: string;
    studentLevel: string;
    activityStyle: string;
}
