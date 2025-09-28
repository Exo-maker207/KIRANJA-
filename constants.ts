import React from 'react';
import type { Subject, Difficulty } from './types';
import { EmbeddedIcon, PowerIcon, SoftwareIcon, NetworkIcon, ITIcon, MathIcon, PhysicsIcon, AutomationIcon } from './components/icons';

// FIX: Replaced JSX syntax (<Component />) with React.createElement(Component)
// to allow using components in a .ts file without enabling JSX compilation for it.
export const SUBJECTS: Subject[] = [
  {
    name: "Embedded Systems",
    promptHint: "e.g., 'Microcontroller Architecture'",
    icon: React.createElement(EmbeddedIcon),
  },
  {
    name: "Electricity and Power Electronics",
    promptHint: "e.g., 'Three-Phase Inverters'",
    icon: React.createElement(PowerIcon),
  },
  {
    name: "Software Engineering",
    promptHint: "e.g., 'Agile Development Methodology'",
    icon: React.createElement(SoftwareIcon),
  },
  {
    name: "Network Engineering",
    promptHint: "e.g., 'OSI Model vs TCP/IP Model'",
    icon: React.createElement(NetworkIcon),
  },
  {
    name: "Information and Technology (IT)",
    promptHint: "e.g., 'Cloud Computing Basics'",
    icon: React.createElement(ITIcon),
  },
  {
    name: "Mathematics for Engineers",
    promptHint: "e.g., 'Laplace Transforms'",
    icon: React.createElement(MathIcon),
  },
  {
    name: "Physics for Engineers",
    promptHint: "e.g., 'Semiconductor Physics'",
    icon: React.createElement(PhysicsIcon),
  },
  {
    name: "System Automation",
    promptHint: "e.g., 'PID Controllers'",
    icon: React.createElement(AutomationIcon),
  },
];

export const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'PhD'];
