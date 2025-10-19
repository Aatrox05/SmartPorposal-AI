
import React from 'react';
import { CopyButton } from './CopyButton';

interface GeneratedProposalProps {
  proposal: string;
  setProposal: (value: string) => void;
  isLoading: boolean;
}

export const GeneratedProposal: React.FC<GeneratedProposalProps> = ({ proposal, setProposal, isLoading }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 relative min-h-[400px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Generated Proposal</h2>
        <CopyButton textToCopy={proposal} />
      </div>
      <div className="flex-grow">
        {isLoading ? (
          <div className="absolute inset-0 bg-slate-100/50 dark:bg-slate-800/50 flex flex-col items-center justify-center rounded-b-xl">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-300 font-semibold">AI is crafting your proposal...</p>
          </div>
        ) : proposal ? (
            <textarea
              value={proposal}
              onChange={(e) => setProposal(e.target.value)}
              className="w-full h-full min-h-[350px] p-3 text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
              placeholder="Your generated proposal will appear here."
            />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-slate-50 dark:bg-slate-700/50 rounded-md border-2 border-dashed border-slate-300 dark:border-slate-600">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="font-semibold text-slate-700 dark:text-slate-200">Ready to Create Magic?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Fill in the details on the left, and your personalized proposal will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
