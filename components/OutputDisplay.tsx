
import React, { useState, useEffect } from 'react';

interface OutputDisplayProps {
    output: string;
    isLoading: boolean;
    error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center p-8 text-center">
        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg font-semibold text-slate-600">Generating your lesson materials...</p>
        <p className="text-sm text-slate-500">This might take a moment.</p>
    </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="bg-red-50 border-l-4 border-red-400 p-4">
        <div className="flex">
            <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
            </div>
            <div className="ml-3">
                <p className="text-sm text-red-700">{message}</p>
            </div>
        </div>
    </div>
);

const OutputDisplay: React.FC<OutputDisplayProps> = ({ output, isLoading, error }) => {
    const [copySuccess, setCopySuccess] = useState('');

    useEffect(() => {
        if (copySuccess) {
            const timer = setTimeout(() => setCopySuccess(''), 2000);
            return () => clearTimeout(timer);
        }
    }, [copySuccess]);

    const handleCopy = () => {
        navigator.clipboard.writeText(output).then(() => {
            setCopySuccess('Copied!');
        }, () => {
            setCopySuccess('Failed to copy.');
        });
    };
    
    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <ErrorDisplay message={error} />;
    }

    if (!output) {
        return null;
    }

    return (
        <div className="mt-12">
             <div className="relative bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <button
                    onClick={handleCopy}
                    className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-1 px-3 rounded-md text-sm transition-colors"
                >
                    {copySuccess || 'Copy'}
                </button>
                <div className="prose prose-slate max-w-none">
                    <pre className="whitespace-pre-wrap break-words font-sans bg-transparent p-0">{output}</pre>
                </div>
            </div>
        </div>
    );
};

export default OutputDisplay;
