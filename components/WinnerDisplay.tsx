import React from 'react';
import { Icon } from './Icon';

interface WinnerDisplayProps {
  winnerName: string;
}

const WinnerDisplay: React.FC<WinnerDisplayProps> = ({ winnerName }) => {
  const isTie = winnerName === 'Tie';

  return (
    <div className="p-6 my-4 bg-yellow-100 dark:bg-yellow-900/50 border-2 border-yellow-400 dark:border-yellow-600 rounded-xl text-center shadow-lg animate-fade-in-down">
      <div className="w-16 h-16 mx-auto text-yellow-500 dark:text-yellow-400">
        <Icon name="goldMedal" className="w-full h-full" />
      </div>
      <h2 className="text-3xl font-bold text-yellow-800 dark:text-yellow-200 mt-4">
        {isTie ? "It's a Tie!" : `${winnerName} Wins This Round!`}
      </h2>
      <p className="text-yellow-700 dark:text-yellow-400 mt-1">
        {isTie ? "A moment of peace and compromise has been reached." : "Points awarded in the Couples Olympics!"}
      </p>
    </div>
  );
};

export default WinnerDisplay;
