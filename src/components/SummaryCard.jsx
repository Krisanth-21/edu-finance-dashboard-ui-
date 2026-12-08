import React from 'react';
import PropTypes from 'prop-types';

export default function SummaryCard({ label, value }) {
  return (
    <article className="bg-white border border-[#E2EAE7] rounded-[12px] p-4 sm:p-5">
      <p className="text-[13px] font-medium text-[#526760] mb-1.5">
        {label}
      </p>
      <p className="text-[22px] sm:text-[24px] font-bold text-[#143E37] tracking-tight">
        {value}
      </p>
    </article>
  );
}

SummaryCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
