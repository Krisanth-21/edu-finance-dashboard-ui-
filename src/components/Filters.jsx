import React from 'react';
import PropTypes from 'prop-types';

export default function Filters({
  filters,
  regions,
  statuses,
  onSearchChange,
  onRegionChange,
  onStatusChange,
  onSortChange,
  onReset,
}) {
  const sortValue = `${filters.sortBy}-${filters.sortOrder}`;
  const hasActiveFilters = filters.search !== ''
    || filters.region !== 'All'
    || filters.status !== 'All'
    || sortValue !== 'date-desc';

  const handleSortSelect = (event) => {
    const [sortBy, sortOrder] = event.target.value.split('-');
    onSortChange(sortBy, sortOrder);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-end gap-3 mb-4">
      <div className="flex-1 min-w-[200px]">
        <label
          htmlFor="txn-search"
          className="block text-[12px] font-medium text-[#526760] mb-1"
        >
          Search ID or account
        </label>
        <input
          id="txn-search"
          type="search"
          value={filters.search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search TXN-1060 or Account 160..."
          className="w-full h-9 px-3 rounded-[10px] border border-[#D4DFDB] bg-[#F3F6F5] text-[13px] text-[#263C39] placeholder-[#526760] focus:outline-none focus:ring-2 focus:ring-[#347765] focus:bg-white"
        />
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-end gap-2.5">
        <div>
          <label
            htmlFor="txn-region"
            className="block text-[12px] font-medium text-[#526760] mb-1"
          >
            Region
          </label>
          <select
            id="txn-region"
            value={filters.region}
            onChange={(e) => onRegionChange(e.target.value)}
            className="w-full sm:w-auto h-9 px-2.5 rounded-[10px] border border-[#D4DFDB] bg-white text-[13px] text-[#263C39] focus:outline-none focus:ring-2 focus:ring-[#347765]"
          >
            <option value="All">All</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="txn-status"
            className="block text-[12px] font-medium text-[#526760] mb-1"
          >
            Status
          </label>
          <select
            id="txn-status"
            value={filters.status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full sm:w-auto h-9 px-2.5 rounded-[10px] border border-[#D4DFDB] bg-white text-[13px] text-[#263C39] focus:outline-none focus:ring-2 focus:ring-[#347765]"
          >
            <option value="All">All</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="txn-sort"
            className="block text-[12px] font-medium text-[#526760] mb-1"
          >
            Sort
          </label>
          <select
            id="txn-sort"
            value={sortValue}
            onChange={handleSortSelect}
            className="w-full sm:w-auto h-9 px-2.5 rounded-[10px] border border-[#D4DFDB] bg-white text-[13px] text-[#263C39] focus:outline-none focus:ring-2 focus:ring-[#347765]"
          >
            <option value="date-desc">Date ↓ (Newest)</option>
            <option value="date-asc">Date ↑ (Oldest)</option>
            <option value="amount-desc">Amount ↓ (High–Low)</option>
            <option value="amount-asc">Amount ↑ (Low–High)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters}
          className="h-9 px-3.5 rounded-[10px] border border-[#D4DFDB] bg-white text-[13px] font-medium text-[#143E37] hover:bg-[#F3F6F5] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#347765]"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

Filters.propTypes = {
  filters: PropTypes.shape({
    search: PropTypes.string.isRequired,
    region: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    sortBy: PropTypes.oneOf(['date', 'amount']).isRequired,
    sortOrder: PropTypes.oneOf(['asc', 'desc']).isRequired,
  }).isRequired,
  regions: PropTypes.arrayOf(PropTypes.string).isRequired,
  statuses: PropTypes.arrayOf(PropTypes.string).isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onRegionChange: PropTypes.func.isRequired,
  onStatusChange: PropTypes.func.isRequired,
  onSortChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
};
