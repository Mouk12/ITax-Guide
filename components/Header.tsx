import React from 'react';

interface HeaderProps {
  onToggleFilters: () => void;
  isFilterVisible: boolean;
}

const Header: React.FC<HeaderProps> = ({ onToggleFilters, isFilterVisible }) => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm shadow-md sticky top-0 z-10">
      <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9Z"/>
              <path d="M11 8.5v-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v2"/>
              <path d="M8 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-1Z"/>
          </svg>
          <div>
              <h1 className="text-xl font-bold text-white">Indian Tax Guide AI</h1>
              <p className="text-sm text-slate-400">Your beginner-friendly guide to Indian taxation</p>
          </div>
        </div>
        <button
          onClick={onToggleFilters}
          className={`p-2 rounded-full transition-colors ${isFilterVisible ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
          aria-label="Toggle filters"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;