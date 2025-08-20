
import React, { useState, useEffect } from 'react';

interface CodeDisplayProps {
  code: string;
  isLoading: boolean;
  error: string | null;
}

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50">
      <path d="M10 12.5a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1-5 0Z" />
      <path d="M10 10V3.5a2.5 2.5 0 1 1 5 0V10" />
      <path d="M10 14v6.5a2.5 2.5 0 1 0 5 0V14" />
    </svg>
    <h3 className="text-lg font-semibold text-text-primary">Generated Code Will Appear Here</h3>
    <p className="max-w-md">Fill out the component specification and click "Generate Component" to see the AI's creation.</p>
  </div>
);

const Loader: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary">
        <svg className="animate-spin h-10 w-10 text-primary mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <h3 className="text-lg font-semibold text-text-primary">Translating Philosophy to Code...</h3>
        <p className="max-w-md">The AI is interpreting your ontological specification. This may take a moment.</p>
    </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex flex-col items-center justify-center h-full text-center text-red-400 p-4 bg-red-900/20 border border-red-500 rounded-md">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-lg font-semibold text-red-300">Generation Failed</h3>
        <p className="text-sm">{message}</p>
    </div>
);

export const CodeDisplay: React.FC<CodeDisplayProps> = ({ code, isLoading, error }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopyStatus('copied');
    }, () => {
      // Handle error
    });
  };

  useEffect(() => {
    if (copyStatus === 'copied') {
      const timer = setTimeout(() => setCopyStatus('idle'), 2000);
      return () => clearTimeout(timer);
    }
  }, [copyStatus]);
  
  useEffect(() => {
    setCopyStatus('idle');
  }, [code]);

  const renderContent = () => {
    if (isLoading) {
        return <Loader />;
    }
    if (error) {
        return <ErrorDisplay message={error} />;
    }
    if (code) {
        return (
            <pre className="p-4 rounded-md overflow-auto"><code className="language-tsx text-sm">{code}</code></pre>
        );
    }
    return <Placeholder />;
  }

  return (
    <div className="bg-surface rounded-lg border border-border shadow-xl h-full min-h-[500px] lg:min-h-0 flex flex-col">
      <div className="flex justify-between items-center p-4 border-b border-border">
        <h2 className="text-xl font-semibold">Generated Component</h2>
        {code && !isLoading && !error && (
          <button
            onClick={handleCopy}
            className="flex items-center px-3 py-1.5 text-xs font-medium bg-background text-text-secondary border border-border rounded-md hover:bg-gray-700 transition"
          >
            {copyStatus === 'copied' ? (
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            )}
            {copyStatus === 'copied' ? 'Copied!' : 'Copy Code'}
          </button>
        )}
      </div>
      <div className="flex-grow p-4 bg-background/50 overflow-auto font-mono">
        {renderContent()}
      </div>
    </div>
  );
};
