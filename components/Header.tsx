
import React from 'react';

const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 9.5 7h0A2.5 2.5 0 0 1 7 4.5v0A2.5 2.5 0 0 1 9.5 2Z" />
    <path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v0A2.5 2.5 0 0 1 14.5 7h0A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 14.5 2Z" />
    <path d="M12 12a2.5 2.5 0 0 0-2.5 2.5v0A2.5 2.5 0 0 0 12 17h0a2.5 2.5 0 0 0 2.5-2.5v0A2.5 2.5 0 0 0 12 12Z" />
    <path d="M4.5 10A2.5 2.5 0 0 1 7 12.5v0A2.5 2.5 0 0 1 4.5 15h0A2.5 2.5 0 0 1 2 12.5v0A2.5 2.5 0 0 1 4.5 10Z" />
    <path d="M19.5 10A2.5 2.5 0 0 1 22 12.5v0A2.5 2.5 0 0 1 19.5 15h0A2.5 2.5 0 0 1 17 12.5v0A2.5 2.5 0 0 1 19.5 10Z" />
    <path d="M12 22a2.5 2.5 0 0 1-2.5-2.5v0A2.5 2.5 0 0 1 12 17h0a2.5 2.5 0 0 1 2.5 2.5v0A2.5 2.5 0 0 1 12 22Z" />
    <path d="M12 12v- पॉइंट"/>
    <path d="M7 4.5h.01"/>
    <path d="M17 4.5h.01"/>
    <path d="M4.5 15v-5"/>
    <path d="M19.5 15v-5"/>
    <path d="M7 12.5H2"/>
    <path d="M17 12.5h5"/>
    <path d="m14.5 7-.5 5"/>
    <path d="m9.5 7 .5 5"/>
  </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="bg-surface border-b border-border p-6 shadow-lg">
      <div className="container mx-auto flex flex-col items-center text-center">
        <div className="flex items-center gap-4 mb-2">
           <BrainIcon className="w-10 h-10 text-primary" />
           <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
            Ontological Component Builder
           </h1>
        </div>
        <p className="text-text-secondary max-w-2xl">
          Define the philosophical essence of a UI component using the DOOR framework, and let AI translate your vision into functional code.
        </p>
      </div>
    </header>
  );
};
