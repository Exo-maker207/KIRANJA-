
import React from 'react';
import type { QuizQuestion, UserAnswers } from '../types';

interface QuizViewProps {
  quiz: QuizQuestion[];
  userAnswers: UserAnswers;
  isSubmitted: boolean;
  onAnswerSelect: (questionIndex: number, answer: string) => void;
  onSubmit: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ quiz, userAnswers, isSubmitted, onAnswerSelect, onSubmit }) => {
  
  const calculateScore = () => {
    return quiz.reduce((score, question, index) => {
      if (userAnswers[index] === question.correctAnswer) {
        return score + 1;
      }
      return score;
    }, 0);
  };
  
  const score = calculateScore();

  return (
    <div className="space-y-8">
      {isSubmitted && (
        <div className="bg-slate-700/50 p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold text-sky-400">Quiz Results</h2>
            <p className="text-4xl font-bold text-white mt-2">{score} / {quiz.length}</p>
            <p className="text-slate-400 mt-1">
                {score / quiz.length >= 0.8 ? 'Excellent work!' : (score / quiz.length >= 0.5 ? 'Good effort!' : 'Keep studying!')}
            </p>
        </div>
      )}
      {quiz.map((q, index) => (
        <div key={index} className="bg-slate-900 p-6 rounded-xl shadow-inner">
          <p className="font-semibold text-lg text-slate-200">{index + 1}. {q.question}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {q.options.map((option, optionIndex) => {
                const isSelected = userAnswers[index] === option;
                const isCorrect = q.correctAnswer === option;

                let buttonClass = 'bg-slate-800 hover:bg-slate-700'; // Default
                if (isSubmitted) {
                    if (isCorrect) {
                        buttonClass = 'bg-green-800/80 border-green-500 text-white'; // Correct answer
                    } else if (isSelected && !isCorrect) {
                        buttonClass = 'bg-red-800/80 border-red-500 text-white'; // User's incorrect selection
                    } else {
                        buttonClass = 'bg-slate-800/50 text-slate-400'; // Not selected, not correct
                    }
                } else if (isSelected) {
                    buttonClass = 'bg-sky-700 border-sky-500'; // Selected before submission
                }
              
              return (
                <button
                  key={optionIndex}
                  onClick={() => onAnswerSelect(index, option)}
                  disabled={isSubmitted}
                  className={`p-3 text-left rounded-md border-2 border-transparent transition-all w-full ${buttonClass} ${!isSubmitted ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {isSubmitted && (
            <div className="mt-4 p-4 bg-slate-800/50 rounded-md">
                <p className="font-bold text-sky-300">Explanation:</p>
                <p className="text-slate-300">{q.explanation}</p>
            </div>
          )}
        </div>
      ))}
      {!isSubmitted && (
        <div className="text-center mt-8">
            <button
                onClick={onSubmit}
                disabled={Object.keys(userAnswers).length !== quiz.length}
                className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-md transition-all duration-300"
            >
                Submit Quiz
            </button>
        </div>
      )}
    </div>
  );
};
