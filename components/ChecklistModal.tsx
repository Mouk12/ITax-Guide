import React, { useState, useEffect } from 'react';
import ChecklistItem from './ChecklistItem';

interface ChecklistModalProps {
  onClose: () => void;
  onLearnMore: (query: string) => void;
}

const CHECKLIST_ITEMS = [
  {
    id: 'gather_docs',
    title: 'Gather Necessary Documents',
    description: "Collect your PAN card, Aadhaar card, bank account details, Form 16 from your employer, and proofs for deductions.",
    learnMoreQuery: 'What documents do I need to file my taxes in India?',
  },
  {
    id: 'choose_regime',
    title: 'Choose Between Tax Regimes',
    description: "Decide if the Old Regime (with deductions) or the New Regime (with lower rates but no deductions) is better for you.",
    learnMoreQuery: 'Explain the difference between the old and new tax regimes.',
  },
  {
    id: 'calc_income',
    title: 'Calculate Total Income',
    description: "Sum up your income from all sources, including salary, interest, and any other earnings.",
    learnMoreQuery: 'How do I calculate my total taxable income?',
  },
  {
    id: 'claim_deductions',
    title: 'Claim Deductions',
    description: "If using the Old Regime, identify all eligible deductions like Section 80C, 80D, HRA, etc.",
    learnMoreQuery: 'What are the most common tax deductions I can claim?',
  },
  {
    id: 'calc_tax',
    title: 'Calculate Tax Liability',
    description: "Apply the relevant tax slab rates to your taxable income to determine the amount of tax you owe.",
    learnMoreQuery: 'Show me the latest income tax slab rates.',
  },
  {
    id: 'file_itr',
    title: 'File ITR on E-filing Portal',
    description: "Register or log in to the official income tax e-filing portal and fill out the appropriate ITR form.",
    learnMoreQuery: 'Give me a step-by-step guide to filing ITR on the portal.',
  },
  {
    id: 'verify_itr',
    title: 'Verify Your ITR',
    description: "After filing, you must verify your return, usually through Aadhaar OTP. This is a mandatory final step.",
    learnMoreQuery: 'How can I verify my income tax return?',
  },
];

const STORAGE_KEY = 'tax_checklist_progress';

const ChecklistModal: React.FC<ChecklistModalProps> = ({ onClose, onLearnMore }) => {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const savedProgress = localStorage.getItem(STORAGE_KEY);
    if (savedProgress) {
      setCheckedItems(new Set(JSON.parse(savedProgress)));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(checkedItems)));
  }, [checkedItems]);

  const handleToggle = (id: string) => {
    setCheckedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-title"
    >
      <div 
        className="bg-slate-800 border border-slate-700 rounded-xl w-full max-w-2xl max-h-[80vh] flex flex-col animate-modal-in"
        onClick={e => e.stopPropagation()}
      >
        <header className="p-4 border-b border-slate-700 flex justify-between items-center flex-shrink-0">
          <h2 id="checklist-title" className="text-lg font-semibold text-white">Beginner's Tax Filing Checklist</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Close checklist">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </header>
        <div className="p-6 overflow-y-auto space-y-4">
          {CHECKLIST_ITEMS.map(item => (
            <ChecklistItem
              key={item.id}
              item={item}
              isChecked={checkedItems.has(item.id)}
              onToggle={() => handleToggle(item.id)}
              onLearnMore={onLearnMore}
            />
          ))}
        </div>
        <footer className="p-4 border-t border-slate-700 text-right flex-shrink-0">
            <button onClick={onClose} className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-500 transition-colors">Done</button>
        </footer>
      </div>
    </div>
  );
};

export default ChecklistModal;
