import React from 'react';

interface ChecklistItemData {
  id: string;
  title: string;
  description: string;
  learnMoreQuery: string;
}

interface ChecklistItemProps {
  item: ChecklistItemData;
  isChecked: boolean;
  onToggle: () => void;
  onLearnMore: (query: string) => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ item, isChecked, onToggle, onLearnMore }) => {
  return (
    <div className={`p-4 rounded-lg transition-colors ${isChecked ? 'bg-slate-700/50' : 'bg-slate-900/50'}`}>
      <div className="flex items-start space-x-4">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={onToggle}
          id={`checkbox-${item.id}`}
          className="mt-1 h-5 w-5 rounded bg-slate-600 border-slate-500 text-blue-500 focus:ring-blue-500 cursor-pointer"
        />
        <div className="flex-1">
          <label htmlFor={`checkbox-${item.id}`} className="font-medium text-slate-100 cursor-pointer">{item.title}</label>
          <p className="text-sm text-slate-400 mt-1">{item.description}</p>
        </div>
        <button
            onClick={() => onLearnMore(item.learnMoreQuery)}
            className="text-xs bg-slate-700 text-slate-300 px-2.5 py-1 rounded-full hover:bg-slate-600 transition-colors whitespace-nowrap"
        >
            Learn More
        </button>
      </div>
    </div>
  );
};

export default ChecklistItem;
