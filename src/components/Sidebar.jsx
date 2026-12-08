import React from 'react';
import PropTypes from 'prop-types';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', shortLabel: 'O', href: '#overview' },
  { id: 'transactions', label: 'Transactions', shortLabel: 'T', href: '#transactions' },
];

export default function Sidebar({ activeSection, onSelectSection }) {
  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:flex md:w-[76px] lg:w-[224px] shrink-0 flex-col bg-[#143E37] text-white min-h-screen"
    >
      <div className="flex items-center gap-3 px-4 lg:px-5 h-16 border-b border-white/10 justify-center lg:justify-start">
        <img
          src="./assets/logo.svg"
          alt="Edu Finance logo"
          width="32"
          height="32"
          className="w-8 h-8 shrink-0 rounded-lg"
        />
        <span className="hidden lg:inline text-[15px] font-semibold tracking-tight text-white">
          Edu Finance
        </span>
      </div>

      <nav className="flex-1 px-2.5 lg:px-3 py-4 space-y-1.5">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onSelectSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 justify-center lg:justify-start ${
                isActive
                  ? 'bg-[#347765] text-white'
                  : 'text-[#D6E4DF] hover:bg-white/10 hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className="w-5 h-5 flex items-center justify-center font-semibold text-[13px] shrink-0"
              >
                {item.shortLabel}
              </span>
              <span className="hidden lg:inline">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

Sidebar.propTypes = {
  activeSection: PropTypes.oneOf(['overview', 'transactions']).isRequired,
  onSelectSection: PropTypes.func.isRequired,
};
