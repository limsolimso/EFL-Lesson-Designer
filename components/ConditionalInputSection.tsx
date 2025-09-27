import React, { useCallback, useState, useId } from 'react';

// Declare global variables for file parsing libraries
declare const mammoth: any;
declare const XLSX: any;
declare const pdfjsLib: any;

interface ConditionalInputSectionProps {
    title: string;
    description: string;
    isVisible: boolean;
    content: string;
    onContentChange: (content: string) => void;
}

const ConditionalInputSection: React.FC<ConditionalInputSectionProps> = ({ title, description, isVisible, content, onContentChange }) => {
    const [fileName, setFileName] = useState('');
    const [isParsing, setIsParsing] = useState(false);
    const [parseError, setParseError] = useState<string | null>(null);
    const fileInputId = useId();

    const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setIsParsing(true);
        setParseError(null);
        onContentChange(''); 

        try {
            let text = '';
            const fileExtension = file.name.split('.').pop()?.toLowerCase();
            
            if (fileExtension === 'txt' || file.type === 'text/plain') {
                text = await file.text();
            } else if (fileExtension === 'pdf') {
                if (typeof pdfjsLib === 'undefined') throw new Error('PDF library is not loaded.');
                pdfjsLib.GlobalWorkerOptions.workerSrc = (window as any).pdfjsWorker;
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
                const pageTexts = [];
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const pageText = textContent.items.map((item: any) => item.str).join(' ');
                    pageTexts.push(pageText);
                }
                text = pageTexts.join('\n\n');
            } else if (fileExtension === 'docx') {
                if (typeof mammoth === 'undefined') throw new Error('DOCX library is not loaded.');
                const arrayBuffer = await file.arrayBuffer();
                const result = await mammoth.extractRawText({ arrayBuffer });
                text = result.value;
            } else if (fileExtension === 'xlsx') {
                 if (typeof XLSX === 'undefined') throw new Error('XLSX library is not loaded.');
                const arrayBuffer = await file.arrayBuffer();
                const workbook = XLSX.read(arrayBuffer, { type: 'array' });
                let fullText = '';
                workbook.SheetNames.forEach(sheetName => {
                    const worksheet = workbook.Sheets[sheetName];
                    const sheetText = XLSX.utils.sheet_to_txt(worksheet);
                    fullText += sheetText + '\n';
                });
                text = fullText;
            } else {
                throw new Error(`Unsupported file type: .${fileExtension}`);
            }
            
            onContentChange(text);

        } catch (error: any) {
            console.error("Error parsing file:", error);
            const errorMessage = `Error parsing ${file.name}: ${error.message || 'Unknown error'}`;
            setParseError(errorMessage);
            setFileName('');
        } finally {
            setIsParsing(false);
            if(event.target) {
                event.target.value = '';
            }
        }
    }, [onContentChange]);

    const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        onContentChange(event.target.value);
        if (fileName) setFileName('');
        if (parseError) setParseError(null);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-700">{title}</h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">{description}</p>
            
            <div className="space-y-4">
                <textarea
                    rows={8}
                    className="w-full p-3 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    placeholder="Paste your content here or upload a file below..."
                    value={content}
                    onChange={handleTextChange}
                ></textarea>

                <div className="flex items-center justify-center w-full">
                    <span className="text-slate-500 font-semibold px-4">OR</span>
                </div>

                <div className="w-full">
                    <label htmlFor={fileInputId} className={`w-full flex items-center justify-center px-4 py-4 border-2 border-slate-300 border-dashed rounded-md cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors ${isParsing ? 'opacity-50 cursor-wait' : ''}`}>
                        { isParsing ? (
                            <svg className="animate-spin h-8 w-8 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                        )}
                        <div className="ml-4 text-sm text-slate-600 text-left">
                            <span className="font-semibold text-indigo-600">{isParsing ? 'Parsing file...' : 'Upload a file'}</span>
                            {fileName && !isParsing && !parseError ? (
                                <p className="text-xs text-slate-500 mt-1">Selected: {fileName}</p>
                            ) : (
                                !isParsing && <p className="text-xs text-slate-500 mt-1">TXT, PDF, DOCX, XLSX</p>
                            )}
                        </div>
                        <input id={fileInputId} name="file-upload" type="file" className="sr-only" accept=".txt,text/plain,.pdf,.docx,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={handleFileChange} disabled={isParsing} />
                    </label>
                    {parseError && <p className="text-xs text-red-600 mt-2">{parseError}</p>}
                </div>
            </div>
        </div>
    );
};

export default ConditionalInputSection;