import React from 'react';
import PropTypes from 'prop-types';

export default function Header({ workspaceTitle, periodShort }) {
  return (
    <header className="bg-white border-b border-[#E2EAE7] px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="md:hidden text-[16px] font-bold text-[#143E37]">
          Edu Finance
        </span>
        <span className="hidden md:inline text-[15px] font-semibold text-[#263C39]">
          {workspaceTitle}
        </span>
      </div>
      <div className="text-[13px] font-medium text-[#526760]">
        {periodShort}
      </div>
    </header>
  );
}

Header.propTypes = {
  workspaceTitle: PropTypes.string.isRequired,
  periodShort: PropTypes.string.isRequired,
};
