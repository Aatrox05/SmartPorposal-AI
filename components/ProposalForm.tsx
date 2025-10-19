
import React from 'react';
import { Perspective } from '../types';
import { Spinner } from './Spinner';

interface ProposalFormProps {
  perspective: Perspective;
  setPerspective: (perspective: Perspective) => void;
  clientPost: string;
  setClientPost: (value: string) => void;
  userDetails: string;
  setUserDetails: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  error: string | null;
}

const PerspectiveButton: React.FC<{
  label: string;
  value: Perspective;
  currentValue: Perspective;
  onClick: (value: Perspective) => void;
  icon: React.ReactNode;
}> = ({ label, value, currentValue, onClick, icon }) => (
  <button
    onClick={() => onClick(value)}
    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-800 focus:ring-blue-500 ${
      currentValue === value
        ? 'bg-blue-600 text-white shadow-md'
        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600'
    }`}
  >
    {icon}
    {label}
  </button>
);

export const ProposalForm: React.FC<ProposalFormProps> = ({
  perspective,
  setPerspective,
  clientPost,
  setClientPost,
  userDetails,
  setUserDetails,
  onGenerate,
  isLoading,
  error,
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 space-y-6">
      <div>
        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
          1. Choose Your Perspective
        </label>
        <div className="flex gap-2 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-lg">
          <PerspectiveButton
            label="Individual"
            value={Perspective.INDIVIDUAL}
            currentValue={perspective}
            onClick={setPerspective}
            icon={<UserIcon />}
          />
          <PerspectiveButton
            label="Company"
            value={Perspective.COMPANY}
            currentValue={perspective}
            onClick={setPerspective}
            icon={<CompanyIcon />}
          />
        </div>
      </div>

      <div>
        <label htmlFor="client-post" className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
          2. Paste Client's Post or Job Description
        </label>
        <textarea
          id="client-post"
          rows={6}
          className="w-full p-3 text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder="e.g., 'Looking for a freelance React developer for a 3-month project...'"
          value={clientPost}
          onChange={(e) => setClientPost(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="user-details" className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
          3. Add Your Details & Tone
        </label>
        <textarea
          id="user-details"
          rows={6}
          className="w-full p-3 text-sm bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          placeholder={
            perspective === Perspective.INDIVIDUAL 
              ? "e.g., 'I'm a UI/UX designer with 5 years of experience specializing in SaaS. My portfolio: [link]. I aim for a friendly and collaborative tone.'"
              : "e.g., 'We are a digital agency that builds scalable web apps. Our case studies: [link]. We maintain a professional and results-oriented tone.'"
          }
          value={userDetails}
          onChange={(e) => setUserDetails(e.target.value)}
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={onGenerate}
        disabled={isLoading || !clientPost || !userDetails}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Spinner />
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon />
            Generate Proposal
          </>
        )}
      </button>
    </div>
  );
};

// SVG Icons
const UserIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
);

const CompanyIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
  </svg>
);

const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2l4.444 1.11a1 1 0 01.444 1.889l-3.235 3.235.764 4.88a1 1 0 01-1.451 1.054L10 15.547l-4.111 2.822a1 1 0 01-1.451-1.054l.764-4.88-3.235-3.235a1 1 0 01.444-1.889l4.444-1.11L9.033 2.744A1 1 0 0110 2h2z" clipRule="evenodd" />
    </svg>
);
