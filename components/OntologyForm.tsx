
import React from 'react';
import { OntologicalComponentSpec } from '../types';

interface OntologyFormProps {
  spec: OntologicalComponentSpec;
  onSpecChange: (field: keyof OntologicalComponentSpec, value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const FormField: React.FC<{
  id: keyof OntologicalComponentSpec;
  label: string;
  description: string;
  value: string;
  onChange: (id: keyof OntologicalComponentSpec, value: string) => void;
}> = ({ id, label, description, value, onChange }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-text-primary">{label}</label>
    <p className="text-xs text-text-secondary mb-2">{description}</p>
    <textarea
      id={id}
      name={id}
      rows={id === 'prefLabel' || id === 'definition' ? 2 : 4}
      className="w-full bg-background border border-border rounded-md shadow-sm p-3 focus:ring-primary focus:border-primary transition duration-150 text-sm"
      value={value}
      onChange={(e) => onChange(id, e.target.value)}
    />
  </div>
);

const formFields: Array<{id: keyof OntologicalComponentSpec; label: string; description: string}> = [
    { id: 'prefLabel', label: 'Self (prefLabel)', description: 'A concise, descriptive title for the component.' },
    { id: 'definition', label: 'Thought (Definition)', description: 'A 1-2 sentence summary of the main purpose.' },
    { id: 'logic', label: 'Logic', description: 'The core reasoning, rules, and behavior.' },
    { id: 'unity', label: 'Unity', description: 'The component\'s core, singular purpose.' },
    { id: 'existence', label: 'Existence', description: 'What new concept or reality is brought into existence?' },
    { id: 'improvement', label: 'Improvement', description: 'How this component improves upon existing solutions.' },
    { id: 'mastery', label: 'Mastery', description: 'What skill or concept is mastered or advanced?' },
    { id: 'resonance', label: 'Resonance', description: 'How it fits with broader goals or system design.' },
    { id: 'transcendence', label: 'Transcendence', description: 'The potential the Component has to become a standalone module or application in the future'},
    { id: 'Everything', label: 'Everything', description: 'A holistic evaluatory statement about the Component and its place in the Application'}
];

export const OntologyForm: React.FC<OntologyFormProps> = ({ spec, onSpecChange, onSubmit, isLoading }) => {
  return (
    <div className="bg-surface p-6 rounded-lg border border-border shadow-xl">
      <h2 className="text-2xl font-semibold mb-4 text-text-primary">Component Specification</h2>
      <form onSubmit={(e) => {e.preventDefault(); onSubmit();}} className="space-y-6">
        {formFields.map(field => (
            <FormField 
                key={field.id}
                id={field.id}
                label={field.label}
                description={field.description}
                value={spec[field.id]}
                onChange={onSpecChange}
            />
        ))}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-500 disabled:cursor-not-allowed transition duration-150"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            'Generate Component'
          )}
        </button>
      </form>
    </div>
  );
};
