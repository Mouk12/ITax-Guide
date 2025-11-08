import React from 'react';

interface ExamplePromptsProps {
  onPromptClick: (prompt: string) => void;
  isLoading: boolean;
}

const prompts = [
  'What are common tax deductions?',
  'How do I file my first tax return?',
  'Explain the new vs. old tax regime.',
  'What is Form 16?',
];

const ExamplePrompts: React.FC<ExamplePromptsProps> = ({ onPromptClick, isLoading }) => {
  return (
    <>
      <p className="text-sm text-slate-400 text-center mb-3">Or try one of these examples:</p>
      <div className="flex flex-wrap justify-center gap-2">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onPromptClick(prompt)}
            disabled={isLoading}
            className="bg-slate-800 border border-slate-700 rounded-full px-4 py-1.5 text-sm text-slate-300 hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {prompt}
          </button>
        ))}
      </div>
    </>
  );
};

export default ExamplePrompts;