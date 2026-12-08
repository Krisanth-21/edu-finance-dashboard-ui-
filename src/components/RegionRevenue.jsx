import React from 'react';
import PropTypes from 'prop-types';

const formatInr = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(amount);

export default function RegionRevenue({ data }) {
  const maxAmount = Math.max(...data.map((item) => item.amount), 1);

  return (
    <section
      aria-labelledby="region-revenue-heading"
      className="bg-white border border-[#E2EAE7] rounded-[12px] p-4 sm:p-5"
    >
      <h2
        id="region-revenue-heading"
        className="text-[16px] sm:text-[18px] font-bold text-[#143E37] mb-4"
      >
        Paid revenue by region
      </h2>

      <div className="space-y-3">
        {data.map((item) => {
          const widthPercent = item.amount > 0
            ? Math.max(4, Math.round((item.amount / maxAmount) * 100))
            : 0;

          return (
            <div
              key={item.region}
              className="grid grid-cols-[56px_1fr_auto] items-center gap-3 text-[13px]"
            >
              <span className="font-medium text-[#263C39]">{item.region}</span>
              <div className="h-3.5 bg-[#F3F6F5] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#347765] rounded-full transition-all duration-300"
                  style={{ width: `${widthPercent}%` }}
                  aria-hidden="true"
                />
              </div>
              <span className="font-medium text-[#263C39] tabular-nums min-w-[72px] text-right">
                {formatInr(item.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

RegionRevenue.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      region: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
    }),
  ).isRequired,
};
