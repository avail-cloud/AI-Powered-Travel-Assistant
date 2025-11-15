
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
      <div className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
      <div className="w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse"></div>
      <span className="text-slate-400 text-sm ml-2">Assistant is thinking...</span>
    </div>
  );
};
