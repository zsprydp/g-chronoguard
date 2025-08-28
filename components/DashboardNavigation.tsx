import React from 'react';
import { ChartBarIcon, CalendarDaysIcon, Cog6ToothIcon, CreditCardIcon } from './icons';

type DashboardView = 'dashboard' | 'appointments' | 'billing' | 'settings';

interface DashboardNavigationProps {
    currentView: DashboardView;
    onNavigate: (view: DashboardView) => void;
}

const navItems = [
  { id: 'dashboard', name: 'Dashboard', icon: ChartBarIcon },
  { id: 'appointments', name: 'Appointments', icon: CalendarDaysIcon },
  { id: 'billing', name: 'Billing', icon: CreditCardIcon },
  { id: 'settings', name: 'Settings', icon: Cog6ToothIcon },
];

const DashboardNavigation: React.FC<DashboardNavigationProps> = ({ currentView, onNavigate }) => {
  return (
    <aside className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64">
        <div className="flex flex-col flex-grow bg-white/60 dark:bg-gray-800/50 border-r border-gray-200/80 dark:border-gray-700/60 pt-5 pb-4 overflow-y-auto">
          <div className="flex items-center flex-shrink-0 px-4">
            <svg className="h-8 w-auto text-primary" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2V3z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7V3z" />
                </g>
                <text x="7" y="15.5" fontFamily="Lora, serif" fontSize="9" fontWeight="bold" textAnchor="middle">C</text>
                <text x="17" y="15.5" fontFamily="Lora, serif" fontSize="9" fontWeight="bold" textAnchor="middle">G</text>
            </svg>
            <span className="ml-3 text-xl font-bold font-serif text-gray-800 dark:text-gray-100">ChronoGuard</span>
          </div>
          <div className="mt-8 flex-1 flex flex-col">
            <nav className="flex-1 px-2 space-y-1">
              {navItems.map((item) => {
                const isCurrent = currentView === item.id;
                return (
                  <button
                    key={item.name}
                    onClick={() => onNavigate(item.id as DashboardView)}
                    className={`
                      w-full text-left
                      ${isCurrent
                        ? 'bg-primary/10 text-primary dark:bg-primary/20'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'}
                      group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150
                    `}
                  >
                    <item.icon
                      className={`
                        ${isCurrent ? 'text-primary' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-300'}
                        mr-3 flex-shrink-0 h-6 w-6 transition-colors duration-150
                      `}
                      aria-hidden="true"
                    />
                    {item.name}
                  </button>
                );
                })}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200/80 dark:border-gray-700/60 p-4 mt-auto">
            <a href="#" className="flex-shrink-0 w-full group block">
              <div className="flex items-center">
                <div>
                  <img
                    className="inline-block h-9 w-9 rounded-full"
                    src="https://picsum.photos/id/237/100/100"
                    alt="User avatar"
                  />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white">Jane Doe</p>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300">View profile</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DashboardNavigation;