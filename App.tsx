import React, { useState, useCallback } from 'react';
import { TaskID, LessonInfo } from './types';
import { generateEFLContent } from './services/geminiService';
import Header from './components/Header';
import TaskSelector from './components/TaskSelector';
import LessonInfoForm from './components/LessonInfoForm';
import ConditionalInputSection from './components/ConditionalInputSection';
import OutputDisplay from './components/OutputDisplay';

const App: React.FC = () => {
    const [selectedTasks, setSelectedTasks] = useState<Set<TaskID>>(new Set());
    const [lessonInfo, setLessonInfo] = useState<LessonInfo>({
        skillFocus: '',
        learningGoal: '',
        topic: '',
        studentLevel: '',
        activityStyle: '',
    });
    const [vocabContent, setVocabContent] = useState<string>('');
    const [sourceTextContent, setSourceTextContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [output, setOutput] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const isGenerateButtonDisabled = selectedTasks.size === 0 || !lessonInfo.learningGoal.trim() || isLoading;
    
    const showVocabInput = selectedTasks.has(TaskID.LESSON_PROCEDURE) || selectedTasks.has(TaskID.WORKSHEET);
    const showSourceTextInput = selectedTasks.has(TaskID.COMPREHENSION_QUESTIONS);

    const handleGenerate = useCallback(async () => {
        if (isGenerateButtonDisabled) return;

        setIsLoading(true);
        setError(null);
        setOutput('');

        try {
            const result = await generateEFLContent({
                selectedTasks,
                lessonInfo,
                vocabContent,
                sourceTextContent,
            });
            setOutput(result);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [isGenerateButtonDisabled, selectedTasks, lessonInfo, vocabContent, sourceTextContent]);

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
            <div className="container mx-auto max-w-4xl px-4 py-8">
                <Header />

                <main className="mt-8 space-y-12">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                        <h2 className="text-xl font-bold text-slate-700 border-b pb-4 mb-6">Select Task(s)</h2>
                        <TaskSelector selectedTasks={selectedTasks} onTaskChange={setSelectedTasks} />
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                         <h2 className="text-xl font-bold text-slate-700 border-b pb-4 mb-6">🔹 LESSON CORE INFORMATION</h2>
                        <LessonInfoForm lessonInfo={lessonInfo} onInfoChange={setLessonInfo} />
                    </div>

                    <ConditionalInputSection
                        title="📄 VOCABULARY LIST"
                        description="Upload or paste content. Accepts TXT, PDF, DOCX, XLSX. Text is extracted automatically. If blank, AI will generate a list."
                        isVisible={showVocabInput}
                        content={vocabContent}
                        onContentChange={setVocabContent}
                    />

                    <ConditionalInputSection
                        title="📚 SOURCE TEXT"
                        description="Upload or paste content. Accepts TXT, PDF, DOCX, XLSX. Text is extracted automatically. If blank, AI will generate a text."
                        isVisible={showSourceTextInput}
                        content={sourceTextContent}
                        onContentChange={setSourceTextContent}
                    />
                    
                    <div className="text-center">
                        <button
                            onClick={handleGenerate}
                            disabled={isGenerateButtonDisabled}
                            className="w-full sm:w-auto bg-indigo-600 text-white font-bold text-lg py-4 px-10 rounded-xl shadow-lg hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 ease-in-out transform hover:scale-105"
                        >
                            {isLoading ? 'Generating...' : '🚀 Generate Lesson Materials'}
                        </button>
                    </div>

                    <OutputDisplay output={output} isLoading={isLoading} error={error} />
                </main>
            </div>
        </div>
    );
};

export default App;