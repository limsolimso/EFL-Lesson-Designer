
import React from 'react';
import { LessonInfo } from '../types';
import { SKILL_FOCUS_OPTIONS, CONTEXT_TOPIC_OPTIONS, STUDENT_LEVEL_OPTIONS, ACTIVITY_STYLE_OPTIONS } from '../constants';

interface LessonInfoFormProps {
    lessonInfo: LessonInfo;
    onInfoChange: (newInfo: LessonInfo) => void;
}

const FormField: React.FC<{ label: string; children: React.ReactNode, required?: boolean }> = ({ label, children, required }) => (
    <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {children}
    </div>
);

const LessonInfoForm: React.FC<LessonInfoFormProps> = ({ lessonInfo, onInfoChange }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        onInfoChange({
            ...lessonInfo,
            [e.target.name]: e.target.value,
        });
    };

    const inputStyle = "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Target Skill Focus">
                    <select name="skillFocus" value={lessonInfo.skillFocus} onChange={handleChange} className={inputStyle}>
                        <option value="">Select a skill...</option>
                        {SKILL_FOCUS_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </FormField>
                <FormField label="Context/Topic">
                    <select name="topic" value={lessonInfo.topic} onChange={handleChange} className={inputStyle}>
                        <option value="">Select a topic...</option>
                        {CONTEXT_TOPIC_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </FormField>
                <FormField label="Student Level (언어 능력 기준 5단계)">
                    <select name="studentLevel" value={lessonInfo.studentLevel} onChange={handleChange} className={inputStyle}>
                        <option value="">Select a level...</option>
                        {STUDENT_LEVEL_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </FormField>
                <FormField label="Desired Activity Style/Pedagogy">
                    <select name="activityStyle" value={lessonInfo.activityStyle} onChange={handleChange} className={inputStyle}>
                        <option value="">Select a style...</option>
                        {ACTIVITY_STYLE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </FormField>
            </div>
            <FormField label="Specific Learning Goal (필수)" required>
                <input
                    type="text"
                    name="learningGoal"
                    value={lessonInfo.learningGoal}
                    onChange={handleChange}
                    placeholder="e.g., Students will be able to make polite requests using “Would you mind -ing.”"
                    className={inputStyle}
                />
            </FormField>
        </div>
    );
};

export default LessonInfoForm;
