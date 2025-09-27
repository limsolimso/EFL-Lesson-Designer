
import React from 'react';
import { TaskID } from '../types';
import { TASKS } from '../constants';

interface TaskSelectorProps {
    selectedTasks: Set<TaskID>;
    onTaskChange: (newSelectedTasks: Set<TaskID>) => void;
}

const TaskSelector: React.FC<TaskSelectorProps> = ({ selectedTasks, onTaskChange }) => {
    const handleToggleTask = (taskId: TaskID) => {
        const newSelection = new Set(selectedTasks);
        if (newSelection.has(taskId)) {
            newSelection.delete(taskId);
        } else {
            newSelection.add(taskId);
        }
        onTaskChange(newSelection);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TASKS.map((task) => {
                const isSelected = selectedTasks.has(task.id);
                return (
                    <button
                        key={task.id}
                        onClick={() => handleToggleTask(task.id)}
                        className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                            isSelected
                                ? 'bg-indigo-50 border-indigo-500 shadow-md'
                                : 'bg-slate-50 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
                        }`}
                    >
                        <div className="flex items-start">
                            <div
                                className={`flex-shrink-0 w-5 h-5 rounded-md border-2 mt-1 mr-4 flex items-center justify-center ${
                                    isSelected ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300'
                                }`}
                            >
                                {isSelected && <span className="text-white text-xs">✔</span>}
                            </div>
                            <span className={`font-semibold ${isSelected ? 'text-indigo-800' : 'text-slate-700'}`}>
                                {`[${task.id}] ${task.label}`}
                            </span>
                        </div>
                    </button>
                );
            })}
        </div>
    );
};

export default TaskSelector;
