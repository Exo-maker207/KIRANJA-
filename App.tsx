import React, { useState, useCallback } from 'react';
import { SUBJECTS } from './constants';
import type { Subject, QuizQuestion, UserAnswers, Difficulty } from './types';
import { generateStudyGuide, generateQuiz } from './services/geminiService';
import { Header } from './components/Header';
import { LoadingSpinner } from './components/LoadingSpinner';
import { SubjectCard } from './components/SubjectCard';
import { ModeSelection } from './components/ModeSelection';
import { QuizView } from './components/QuizView';
import { DifficultySelection } from './components/DifficultySelection';

const App: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [topic, setTopic] = useState('');
  const [studyContent, setStudyContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'revise' | 'quiz' | null>(null);
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswers>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setTopic('');
    setStudyContent('');
    setError(null);
    setMode(null);
    setQuiz(null);
    setUserAnswers({});
    setIsQuizSubmitted(false);
    setSelectedDifficulty(null);
  };

  const handleBack = () => {
    if (studyContent || quiz) {
      setStudyContent('');
      setQuiz(null);
      setUserAnswers({});
      setIsQuizSubmitted(false);
      setError(null);
      return;
    }

    if (mode) {
      setMode(null);
      setTopic('');
      setError(null);
      return;
    }

    if (selectedDifficulty) {
      setSelectedDifficulty(null);
      return;
    }

    setSelectedSubject(null);
  };

  const handleGenerateStudyGuide = useCallback(async () => {
    if (!topic || !selectedSubject || !selectedDifficulty) return;

    setIsLoading(true);
    setError(null);
    setStudyContent('');

    try {
      const content = await generateStudyGuide(selectedSubject.name, topic, selectedDifficulty);
      setStudyContent(content);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [topic, selectedSubject, selectedDifficulty]);

  const handleGenerateQuiz = useCallback(async () => {
    if (!topic || !selectedSubject || !selectedDifficulty) return;
    
    setIsLoading(true);
    setError(null);
    setQuiz(null);
    setUserAnswers({});
    setIsQuizSubmitted(false);

    try {
        const quizData = await generateQuiz(selectedSubject.name, topic, selectedDifficulty);
        setQuiz(quizData);
    } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
        setIsLoading(false);
    }
  }, [topic, selectedSubject, selectedDifficulty]);

  const formatContent = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      line = line.trim();
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-2xl font-bold text-sky-300 mt-6 mb-3">{line.substring(4)}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-3xl font-bold text-sky-400 mt-8 mb-4">{line.substring(3)}</h2>;
      }
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-4xl font-bold text-sky-500 mt-10 mb-5">{line.substring(2)}</h1>;
      }
      if (line.startsWith('* ')) {
        return <li key={index} className="ml-6 list-disc text-slate-300">{line.substring(2)}</li>;
      }

      const content: (string | React.ReactElement)[] = [];
      let lastIndex = 0;
      const regex = /\*\*(.*?)\*\*/g;
      let match;

      while ((match = regex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          content.push(line.substring(lastIndex, match.index));
        }
        content.push(<strong key={match.index} className="font-semibold text-sky-300">{match[1]}</strong>);
        lastIndex = regex.lastIndex;
      }

      if (lastIndex < line.length) {
        content.push(line.substring(lastIndex));
      }

      return (
        <p key={index} className="text-slate-200 my-2 leading-relaxed">
          {content}
        </p>
      );
    });
  };

  const renderContent = () => {
    if (!selectedSubject) {
      return (
        <div>
          <p className="text-center text-lg text-slate-400 mb-8">
            Select a subject to begin your study session.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUBJECTS.map((subject) => (
              <SubjectCard key={subject.name} subject={subject} onSelect={handleSubjectSelect} />
            ))}
          </div>
        </div>
      );
    }

    if (!selectedDifficulty) {
      return <DifficultySelection onSelectDifficulty={setSelectedDifficulty} />;
    }

    if (!mode) {
      return <ModeSelection onSelectMode={setMode} />;
    }

    // Topic Input and Content Display
    return (
      <>
        {!studyContent && !quiz && (
          <div className="bg-slate-700/50 p-6 rounded-xl shadow-2xl">
            <h2 className="text-3xl font-bold text-sky-400 mb-2">{selectedSubject.name} - {mode === 'revise' ? 'Study Guide' : 'Quiz'}</h2>
            <p className="text-slate-400 mb-6">Enter a topic you want to {mode === 'revise' ? `learn about at the ${selectedDifficulty} level` : `be quizzed on at the ${selectedDifficulty} level`}.</p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={selectedSubject.promptHint}
                className="flex-grow bg-slate-800 border-2 border-slate-600 focus:border-sky-500 focus:ring-0 text-white rounded-md px-4 py-2 transition-colors"
              />
              <button
                onClick={mode === 'revise' ? handleGenerateStudyGuide : handleGenerateQuiz}
                disabled={isLoading || !topic}
                className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-md transition-all duration-300 flex items-center justify-center"
              >
                {isLoading ? <LoadingSpinner /> : (mode === 'revise' ? 'Generate Guide' : 'Generate Quiz')}
              </button>
            </div>
          </div>
        )}

        <div className="mt-8">
          {error && <p className="text-center text-red-400 bg-red-900/50 p-4 rounded-md">{`Error: ${error}`}</p>}
          
          {studyContent && mode === 'revise' && (
            <div className="bg-slate-900 p-6 sm:p-8 rounded-xl shadow-inner">
              {formatContent(studyContent)}
            </div>
          )}

          {quiz && mode === 'quiz' && (
            <QuizView 
              quiz={quiz}
              userAnswers={userAnswers}
              isSubmitted={isQuizSubmitted}
              onAnswerSelect={(questionIndex, answer) => {
                  if (isQuizSubmitted) return;
                  setUserAnswers(prev => ({...prev, [questionIndex]: answer}));
              }}
              onSubmit={() => setIsQuizSubmitted(true)}
            />
          )}

          {isLoading && !studyContent && !quiz && (
            <div className="text-center p-8 text-slate-400">
                <div className="flex justify-center mb-4"><LoadingSpinner size={8}/></div>
                <p>Generating your {mode} on "{topic}"...</p>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-slate-800 text-slate-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        
        {selectedSubject && (
          <button
            onClick={handleBack}
            className="mb-6 flex items-center text-sky-400 hover:text-sky-300 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Back
          </button>
        )}
        
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
