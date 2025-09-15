
import React from 'react';
import { Icon } from './Icon';

const Header: React.FC = () => {
  return (
    <header className="py-8 text-center">
      <div className="flex justify-center items-center gap-4">
        <Icon name="logo" className="w-12 h-12 text-blue-600 dark:text-blue-500" />
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
          Couple's Quarrel Counselor
        </h1>
      </div>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
        AI-powered unbiased mediation for your disagreements.
      </p>
    </header>
  );
};

export default Header;