import React from 'react';
import { Search } from 'lucide-react';

const CharacterFilters = ({ filters, onFilterChange }) => {
  return (
    <div className="bg-transparent">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10 pointer-events-none">
              <Search className="text-white w-6 h-6" strokeWidth={3} style={{ filter: 'none' }} />
            </div>
            <input
              type="text"
              placeholder="Search characters..."
              value={filters.name}
              onChange={(e) => onFilterChange({ name: e.target.value })}
              className="w-full pl-12 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:ring-2 focus:ring-white focus:border-white focus:outline-none"
              style={{ backdropFilter: 'blur(4px)' }}
            />
          </div>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange({ status: e.target.value })}
            className="px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white focus:ring-2 focus:ring-white focus:border-white focus:outline-none cursor-pointer"
            style={{ backdropFilter: 'blur(4px)' }}
          >
            <option value="" className="bg-purple-900">All Status</option>
            <option value="alive" className="bg-purple-900">Alive</option>
            <option value="dead" className="bg-purple-900">Dead</option>
            <option value="unknown" className="bg-purple-900">Unknown</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default CharacterFilters;