import React from 'react';
import { Search, Filter, CalendarDays, X } from 'lucide-react';

const CATEGORIES = [
  'Food', 'Transport', 'Utilities', 'Shopping', 'Health', 'Entertainment', 'Other'
];

export default function FilterBar({ filters, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  const hasActiveFilters = filters.search || filters.category || filters.dateFrom || filters.dateTo;

  const clearAll = () => {
    onChange({ search: '', category: '', dateFrom: '', dateTo: '' });
  };

  const selectStyle = {
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: `right 0.5rem center`,
    backgroundRepeat: `no-repeat`,
    backgroundSize: `1.5em 1.5em`,
    paddingRight: `2.5rem`,
  };

  return (
    <div className="group bg-brand-card border border-neutral-800 rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl hover:shadow-black/30 hover:border-neutral-700/80 transition-all duration-300 relative overflow-hidden" id="filter-bar">
      {/* Subtle top accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="flex flex-col gap-4">
        {/* Top Row: Search + Category */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-[2]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 transition-colors duration-200 peer-focus:text-brand-orange" />
            <input
              type="text"
              placeholder="Search expenses by title..."
              value={filters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              className="peer w-full bg-neutral-900 border border-neutral-700 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all duration-200 placeholder:text-neutral-500 hover:border-neutral-600"
              id="search-expenses"
            />
          </div>

          {/* Category Filter */}
          <div className="relative flex-1">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
            <select
              value={filters.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-700 rounded-xl pl-10 pr-10 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all duration-200 appearance-none cursor-pointer hover:border-neutral-600"
              style={selectStyle}
              id="filter-category"
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Bottom Row: Date Range */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
          <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5 uppercase tracking-wider">From Date</label>
              <div className="relative">
                <CalendarDays className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => handleChange('dateFrom', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all duration-200 [color-scheme:dark] hover:border-neutral-600"
                  id="filter-date-from"
                />
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-neutral-500 mb-1.5 uppercase tracking-wider">To Date</label>
              <div className="relative">
                <CalendarDays className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => handleChange('dateTo', e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange transition-all duration-200 [color-scheme:dark] hover:border-neutral-600"
                  id="filter-date-to"
                />
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-neutral-400 hover:text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 hover:border-neutral-600 transition-all duration-200 shrink-0 active:scale-95 hover:-translate-y-0.5 animate-fade-in"
              id="clear-filters"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
