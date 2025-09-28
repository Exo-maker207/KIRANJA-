// Fix: Add import for React to use its types.
import type React from 'react';

export interface Subject {
  name: string;
  promptHint: string;
  // Fix: Use React.ReactElement instead of JSX.Element.
  // This resolves the "Cannot find namespace 'JSX'" error because the JSX namespace
  // is not automatically available in `.ts` files.
  icon: React.ReactElement;
}

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | 'PhD';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export type UserAnswers = { [questionIndex: number]: string };