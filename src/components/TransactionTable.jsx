import React from 'react';
import PropTypes from 'prop-types';

const formatInr = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(amount);

const STATUS_STYLES = {
  Paid: 'bg-[#E6F4EF] text-[#143E37]',
  Pending: 'bg-[#FEF3C7] text-[#78350F]',
  Failed: 'bg-[#FEE2E2] text-[#7F1D1D]',
};

export default function TransactionTable({
  transactions,
  loading,
  error,
  onRetry,
  onResetFilters,
}) {
  if (loading) {
    return (
      <div role="status" aria-live="polite" className="py-10 text-center text-[14px] text-[#526760]">
        Loading transactions...
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="py-8 text-center">
        <p className="text-[14px] text-[#7F1D1D] mb-3">
          Unable to load transactions: {error}
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 rounded-[10px] bg-[#143E37] text-white text-[13px] font-medium hover:bg-[#347765] focus:outline-none focus:ring-2 focus:ring-[#347765]"
        >
          Retry
        </button>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div role="status" aria-live="polite" className="py-10 text-center">
        <p className="text-[14px] text-[#526760] mb-3">
          No transactions match the current filters.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="px-4 py-2 rounded-[10px] border border-[#D4DFDB] bg-white text-[#143E37] text-[13px] font-medium hover:bg-[#F3F6F5] focus:outline-none focus:ring-2 focus:ring-[#347765]"
        >
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Desktop & Tablet Table */}
      <div className="hidden md:block overflow-x-auto max-h-[480px] overflow-y-auto rounded-[10px] border border-[#E2EAE7]">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead className="bg-[#EAF0EE] text-[#143E37] sticky top-0 z-10">
            <tr>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">ID</th>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">Date</th>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">Account</th>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">Product</th>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">Region</th>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">Amount</th>
              <th scope="col" className="py-2.5 px-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2EAE7] bg-white text-[#263C39]">
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-[#F3F6F5]/60">
                <td className="py-2.5 px-3.5 font-medium whitespace-nowrap">{txn.id}</td>
                <td className="py-2.5 px-3.5 whitespace-nowrap">{txn.date}</td>
                <td className="py-2.5 px-3.5 whitespace-nowrap">{txn.customer}</td>
                <td className="py-2.5 px-3.5 whitespace-nowrap">{txn.product}</td>
                <td className="py-2.5 px-3.5 whitespace-nowrap">{txn.region}</td>
                <td className="py-2.5 px-3.5 font-medium tabular-nums whitespace-nowrap">
                  {formatInr(txn.amount)}
                </td>
                <td className="py-2.5 px-3.5 whitespace-nowrap">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[12px] font-medium ${
                      STATUS_STYLES[txn.status] || 'bg-[#F3F6F5] text-[#263C39]'
                    }`}
                  >
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (<768px) */}
      <div className="md:hidden space-y-2.5 max-h-[520px] overflow-y-auto">
        {transactions.map((txn) => (
          <article
            key={txn.id}
            className="bg-[#F3F6F5] rounded-[10px] p-3.5 border border-[#E2EAE7] text-[13px]"
          >
            <div className="font-semibold text-[#143E37] mb-1">
              {txn.id} · {txn.customer}
            </div>
            <div className="text-[#526760] mb-1.5">
              {txn.product} · {txn.region}
            </div>
            <div className="flex items-center justify-between text-[#263C39]">
              <span>{txn.date}</span>
              <span className="font-semibold tabular-nums">{formatInr(txn.amount)}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[12px] font-medium ${
                  STATUS_STYLES[txn.status] || 'bg-white text-[#263C39]'
                }`}
              >
                {txn.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

TransactionTable.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      customer: PropTypes.string.isRequired,
      product: PropTypes.string.isRequired,
      region: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      status: PropTypes.string.isRequired,
    }),
  ).isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onRetry: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
};

TransactionTable.defaultProps = {
  error: null,
};
