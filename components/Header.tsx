
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-6 bg-white dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="container mx-auto max-w-5xl px-4 text-center">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
          SmartProposal AI
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">
          Generate human-like proposals for LinkedIn in seconds.
        </p>
      </div>
    </header>
  );
};
