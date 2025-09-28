import React from 'react';
import { DIFFICULTIES } from '../constants';
import type { Difficulty } from '../types';

interface DifficultySelectionProps {
  onSelectDifficulty: (level: Difficulty) => void;
}

export const DifficultySelection: React.FC<DifficultySelectionProps> = ({ onSelectDifficulty }) => {
  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-center text-lg text-slate-400 mb-8">
        Please select your expertise level for this topic.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {DIFFICULTIES.map((level) => (
          <button
            key={level}
            onClick={() => onSelectDifficulty(level)}
            className="bg-slate-700 text-slate-100 font-semibold rounded-lg px-6 py-3 cursor-pointer group hover:bg-sky-600 hover:shadow-sky-500/20 shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};
