import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import RegionRevenue from './components/RegionRevenue';
import Filters from './components/Filters';
import TransactionTable from './components/TransactionTable';
import useTransactions from './hooks/useTransactions';

const formatInr = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(amount);

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const {
    loading,
    error,
    retry,
    metadata,
    filters,
    setSearch,
    setRegion,
    setStatus,
    setSort,
    resetFilters,
    filteredTransactions,
    summary,
    regionRevenue,
  } = useTransactions();

  return (
    <div className="min-h-screen flex bg-[#F3F6F5] text-[#263C39] font-sans">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          workspaceTitle="Finance workspace"
          periodShort="Nov 2026"
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-5 max-w-[1440px] w-full mx-auto">
          <section id="overview" aria-labelledby="overview-heading">
            <div className="mb-4">
              <h1
                id="overview-heading"
                className="text-[22px] sm:text-[26px] font-bold text-[#143E37] tracking-tight"
              >
                Transaction overview
              </h1>
              <p className="text-[13px] sm:text-[14px] text-[#526760] mt-0.5">
                Sales performance · {metadata.period}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <SummaryCard
                label="Paid revenue"
                value={formatInr(summary.paidRevenue)}
              />
              <SummaryCard
                label="Transactions"
                value={summary.totalCount}
              />
              <SummaryCard
                label="Paid orders"
                value={summary.paidOrders}
              />
              <SummaryCard
                label="Pending orders"
                value={summary.pendingOrders}
              />
            </div>
          </section>

          <RegionRevenue data={regionRevenue} />

          <section
            id="transactions"
            aria-labelledby="transactions-heading"
            className="bg-white border border-[#E2EAE7] rounded-[12px] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <h2
                id="transactions-heading"
                className="text-[16px] sm:text-[18px] font-bold text-[#143E37]"
              >
                Transactions
              </h2>
              <span className="text-[12px] text-[#526760]">
                Showing {filteredTransactions.length} {filteredTransactions.length === 1 ? 'record' : 'records'}
              </span>
            </div>

            <Filters
              filters={filters}
              regions={metadata.regions}
              statuses={metadata.statuses}
              onSearchChange={setSearch}
              onRegionChange={setRegion}
              onStatusChange={setStatus}
              onSortChange={setSort}
              onReset={resetFilters}
            />

            <TransactionTable
              transactions={filteredTransactions}
              loading={loading}
              error={error}
              onRetry={retry}
              onResetFilters={resetFilters}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
