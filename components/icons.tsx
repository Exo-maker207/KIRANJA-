
import React from 'react';

// FIX: Added 'as const' to ensure TypeScript infers the most specific types for SVG props.
// This resolves type errors where string was not assignable to more specific types like 'round'.
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "w-full h-full"
} as const;

export const EmbeddedIcon = () => (
  <svg {...iconProps}>
    <rect x="2" y="7" width="20" height="10" rx="2" ry="2"></rect>
    <path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"></path>
    <path d="M12 12h.01"></path>
    <path d="M16 12h.01"></path>
    <path d="M8 12h.01"></path>
  </svg>
);

export const PowerIcon = () => (
  <svg {...iconProps}>
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
  </svg>
);

export const SoftwareIcon = () => (
  <svg {...iconProps}>
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
    <line x1="12" y1="4" x2="12" y2="20"></line>
  </svg>
);

export const NetworkIcon = () => (
  <svg {...iconProps}>
    <line x1="12" y1="2" x2="12" y2="5"></line>
    <line x1="12" y1="19" x2="12" y2="22"></line>
    <line x1="2" y1="12" x2="5" y2="12"></line>
    <line x1="19" y1="12" x2="22" y2="12"></line>
    <circle cx="12" cy="12" r="7"></circle>
    <path d="M12 8a.5.5 0 0 0-1 0v1a.5.5 0 0 0 1 0v-1z"></path>
    <path d="M12 15a.5.5 0 0 0-1 0v1a.5.5 0 0 0 1 0v-1z"></path>
  </svg>
);

export const ITIcon = () => (
  <svg {...iconProps}>
    <rect x="2" y="3" width="20" height="18" rx="2"></rect>
    <path d="M12 18h.01"></path>
    <path d="M7 14h10"></path>
    <path d="M16 3v4"></path>
    <path d="M8 3v4"></path>
  </svg>
);

export const MathIcon = () => (
  <svg {...iconProps}>
    <path d="M4 19l16-14"></path>
    <path d="M4 5l16 14"></path>
    <path d="M14 4h6v6"></path>
    <path d="M4 14v6h6"></path>
  </svg>
);

export const PhysicsIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="2" x2="12" y2="22"></line>
    <path d="M12 12L20 8"></path>
    <path d="M12 12L20 16"></path>
    <path d="M12 12L4 8"></path>
    <path d="M12 12L4 16"></path>
  </svg>
);

export const AutomationIcon = () => (
  <svg {...iconProps}>
    <path d="M12 20V10"></path>
    <path d="M18 20V4"></path>
    <path d="M6 20v-4"></path>
    <path d="M12 8l-2-2 2-2"></path>
    <path d="M18 2l2 2-2 2"></path>
  </svg>
);

export const BookOpenIcon = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
);

export const QuestionMarkCircleIcon = () => (
    <svg {...iconProps} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
