import React from 'react';

interface Filters {
  keyword: string;
  role: 'all' | 'user' | 'model';
  startDate: string;
  endDate: string;
}

interface FilterPanelProps {
  filters: Filters;
  onFilterChange: (name: keyof Filters, value: string) => void;
  onClearFilters: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange, onClearFilters }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onFilterChange(e.target.name as keyof Filters, e.target.value);
  };

  return (
    <div className="bg-slate-800 animate-slide-down border-b border-slate-700">
      <div className="max-w-4xl mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          {/* Keyword Search */}
          <div className="lg:col-span-2">
            <label htmlFor="keyword" className="block text-xs font-medium text-slate-400 mb-1">Keyword</label>
            <input
              type="text"
              id="keyword"
              name="keyword"
              value={filters.keyword}
              onChange={handleInputChange}
              placeholder="Search messages..."
              className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-slate-200 placeholder-slate-500 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {/* Role Filter */}
          <div>
            <label htmlFor="role" className="block text-xs font-medium text-slate-400 mb-1">Role</label>
            <select
              id="role"
              name="role"
              value={filters.role}
              onChange={handleInputChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-slate-200 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="model">Model</option>
            </select>
          </div>
          {/* Date Range Filter */}
          <div>
            <label htmlFor="startDate" className="block text-xs font-medium text-slate-400 mb-1">Start Date</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={filters.startDate}
              onChange={handleInputChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-slate-200 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label htmlFor="endDate" className="block text-xs font-medium text-slate-400 mb-1">End Date</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={filters.endDate}
              onChange={handleInputChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-1.5 text-sm text-slate-200 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        <div className="mt-4 text-right">
          <button
            onClick={onClearFilters}
            className="text-sm text-slate-400 hover:text-white transition-colors font-medium"
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;