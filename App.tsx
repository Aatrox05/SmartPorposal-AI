
import React, { useState, useCallback } from 'react';
import { Perspective } from './types';
import { Header } from './components/Header';
import { ProposalForm } from './components/ProposalForm';
import { GeneratedProposal } from './components/GeneratedProposal';
import { generateProposal } from './services/geminiService';

export default function App(): React.ReactElement {
  const [perspective, setPerspective] = useState<Perspective>(Perspective.INDIVIDUAL);
  const [clientPost, setClientPost] = useState<string>('');
  const [userDetails, setUserDetails] = useState<string>('');
  const [generatedProposal, setGeneratedProposal] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!clientPost.trim() || !userDetails.trim()) {
      setError('Please fill in both the client post and your details.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedProposal('');

    try {
      const proposal = await generateProposal(clientPost, userDetails, perspective);
      setGeneratedProposal(proposal);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`Failed to generate proposal: ${e.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [clientPost, userDetails, perspective]);
  
  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200">
      <Header />
      <main className="container mx-auto max-w-5xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <ProposalForm
            perspective={perspective}
            setPerspective={setPerspective}
            clientPost={clientPost}
            setClientPost={setClientPost}
            userDetails={userDetails}
            setUserDetails={setUserDetails}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            error={error}
          />
          <GeneratedProposal
            proposal={generatedProposal}
            setProposal={setGeneratedProposal}
            isLoading={isLoading}
          />
        </div>
      </main>
      <footer className="text-center py-6 text-sm text-slate-500 dark:text-slate-400">
        <p>Powered by Gemini AI</p>
      </footer>
    </div>
  );
}
