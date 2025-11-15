
import React from 'react';
import { FeatureMode } from '../types';

interface FeatureTabsProps {
  currentMode: FeatureMode;
  setMode: (mode: FeatureMode) => void;
}

export const FeatureTabs: React.FC<FeatureTabsProps> = ({ currentMode, setMode }) => {
  const modes = Object.values(FeatureMode);
  
  return (
    <div className="mb-3 flex flex-wrap gap-2 justify-center">
      {modes.map((mode) => (
        <button
          key={mode}
          onClick={() => setMode(mode)}
          className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
            currentMode === mode
              ? 'bg-sky-500 text-white shadow'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          {mode}
        </button>
      ))}
    </div>
  );
};
