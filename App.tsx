
import React, { useState, useCallback } from 'react';
import { OntologicalComponentSpec } from './types';
import { generateComponentCode } from './services/geminiService';
import { Header } from './components/Header';
import { OntologyForm } from './components/OntologyForm';
import { CodeDisplay } from './components/CodeDisplay';
import { DEFAULT_SPEC } from './constants';

const App: React.FC = () => {
  const [spec, setSpec] = useState<OntologicalComponentSpec>(DEFAULT_SPEC);
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSpecChange = useCallback((field: keyof OntologicalComponentSpec, value: string) => {
    setSpec(prevSpec => ({ ...prevSpec, [field]: value }));
  }, []);

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedCode('');
    try {
      const code = await generateComponentCode(spec);
      setGeneratedCode(code);
    } catch (err) {
      setError(err instanceof Error ? `An error occurred: ${err.message}` : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <OntologyForm 
            spec={spec} 
            onSpecChange={handleSpecChange} 
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />
          <CodeDisplay 
            code={generatedCode} 
            isLoading={isLoading} 
            error={error} 
          />
        </div>
      </main>
       <footer className="text-center py-6 text-sm text-text-secondary">
          <p>Powered by the DOOR (DataObject-Operational-Relations) concept and Gemini.</p>
        </footer>
    </div>
  );
};

export default App;
