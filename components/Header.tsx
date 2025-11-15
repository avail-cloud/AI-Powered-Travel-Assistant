
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="p-4 bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 shadow-md">
      <div className="max-w-4xl mx-auto flex items-center space-x-3">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        <h1 className="text-xl font-bold text-slate-100">
          AI Travel Assistant
        </h1>
      </div>
    </header>
  );
};
