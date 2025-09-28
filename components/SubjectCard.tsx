
import React from 'react';
import type { Subject } from '../types';

interface SubjectCardProps {
  subject: Subject;
  onSelect: (subject: Subject) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(subject)}
      className="bg-slate-700 rounded-xl p-6 cursor-pointer group hover:bg-slate-600/70 hover:shadow-sky-500/20 shadow-lg transform hover:-translate-y-1 transition-all duration-300 ease-in-out flex flex-col items-center text-center"
    >
      <div className="w-16 h-16 mb-4 text-sky-400 group-hover:text-sky-300 transition-colors duration-300">
        {subject.icon}
      </div>
      <h3 className="text-xl font-bold text-slate-100 group-hover:text-white transition-colors duration-300">
        {subject.name}
      </h3>
    </div>
  );
};
