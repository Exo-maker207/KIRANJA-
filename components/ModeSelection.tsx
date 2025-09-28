
import React from 'react';
import { BookOpenIcon, QuestionMarkCircleIcon } from './icons';

interface ModeSelectionProps {
  onSelectMode: (mode: 'revise' | 'quiz') => void;
}

export const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelectMode }) => {
  return (
    <div>
      <p className="text-center text-lg text-slate-400 mb-8">
        How would you like to study this subject?
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <ModeCard
          title="Generate Study Guide"
          description="Get detailed notes and explanations on a topic."
          icon={<BookOpenIcon />}
          onClick={() => onSelectMode('revise')}
        />
        <ModeCard
          title="Take a Quiz"
          description="Test your knowledge with multiple-choice questions."
          icon={<QuestionMarkCircleIcon />}
          onClick={() => onSelectMode('quiz')}
        />
      </div>
    </div>
  );
};

interface ModeCardProps {
  title: string;
  description: string;
  icon: React.ReactElement;
  onClick: () => void;
}

const ModeCard: React.FC<ModeCardProps> = ({ title, description, icon, onClick }) => (
  <div
    onClick={onClick}
    className="bg-slate-700 rounded-xl p-6 cursor-pointer group hover:bg-slate-600/70 hover:shadow-sky-500/20 shadow-lg transform hover:-translate-y-1 transition-all duration-300 ease-in-out flex flex-col items-center text-center"
  >
    <div className="w-16 h-16 mb-4 text-sky-400 group-hover:text-sky-300 transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-100 group-hover:text-white transition-colors duration-300">
      {title}
    </h3>
    <p className="text-slate-400 mt-2">{description}</p>
  </div>
);
