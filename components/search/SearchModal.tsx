import React from 'react';
import Spinner from '../shared/Spinner';

interface SearchModalProps {
    topic: string;
    content: string;
    isLoading: boolean;
    error: string | null;
    onClose: () => void;
}

const parseMarkdown = (text: string): string => {
    // A simple parser for basic markdown
    let html = text
        .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mb-2">$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-3">$1</h2>')
        .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4">$1</h1>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Handle lists
    html = html.replace(/^\* (.*$)/gim, '<ul>\n* $1\n</ul>')
               .replace(/<\/ul>\n<ul>/gim, '')
               .replace(/\* (.*)/gim, '<li class="mb-1">$1</li>');

    // Handle paragraphs and line breaks
    return html.split('\n\n').map(paragraph => {
        if (paragraph.startsWith('<') && paragraph.endsWith('>')) {
            return paragraph;
        }
        return `<p>${paragraph.replace(/\n/g, '<br/>')}</p>`;
    }).join('');
};

const SearchModal: React.FC<SearchModalProps> = ({ topic, content, isLoading, error, onClose }) => {
    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-modal-title"
        >
            <div 
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-11/12 max-w-2xl max-h-[80vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
                    <h2 id="search-modal-title" className="text-lg font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {isLoading ? 'Searching...' : `Results for "${topic}"`}
                    </h2>
                    <button onClick={onClose} className="p-1 rounded-full text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700" aria-label="Close search results">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </header>
                <main className="p-6 overflow-y-auto">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center min-h-[200px]">
                            <Spinner />
                            <p className="mt-4 text-slate-500">Genius AI is searching for your topic...</p>
                        </div>
                    )}
                    {error && (
                        <div className="text-center text-red-500 p-4 bg-red-100 dark:bg-red-900/20 rounded-lg">
                            <p className="font-semibold">Oops! Something went wrong.</p>
                            <p>{error}</p>
                        </div>
                    )}
                    {!isLoading && !error && content && (
                         <div 
                            className="prose dark:prose-invert max-w-none"
                            dangerouslySetInnerHTML={{ __html: parseMarkdown(content) }}
                        />
                    )}
                </main>
            </div>
        </div>
    );
};

export default SearchModal;
