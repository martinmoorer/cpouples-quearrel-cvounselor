import React, { useState, useEffect } from 'react';
import { Icon } from './Icon';

interface ScoreboardProps {
  person1Name: string;
  person2Name: string;
  scores: { [key: string]: number };
  onNameChange: (p1: string, p2: string) => void;
  onResetScores: () => void;
}

const TallyMarks: React.FC<{ count: number }> = ({ count }) => {
  if (count === 0) {
    return <span className="text-slate-400 dark:text-slate-500 italic">No wins yet</span>;
  }
  const fullGroups = Math.floor(count / 5);
  const remainder = count % 5;
  const fives = '|||| '.repeat(fullGroups);
  const ones = '|'.repeat(remainder);
  
  return (
    <span className="text-xl text-blue-600 dark:text-blue-400 font-mono tracking-widest">
      <s className="text-red-500 no-underline decoration-red-500 decoration-4">{fives.slice(0,-1)}</s>
      <span>{ones}</span>
    </span>
  );
};


const Scoreboard: React.FC<ScoreboardProps> = ({ person1Name, person2Name, scores, onNameChange, onResetScores }) => {
  const [p1, setP1] = useState(person1Name);
  const [p2, setP2] = useState(person2Name);

  useEffect(() => {
    setP1(person1Name);
    setP2(person2Name);
  }, [person1Name, person2Name]);

  const handleBlur = () => {
    if (p1.trim() && p2.trim()) {
      onNameChange(p1.trim(), p2.trim());
    }
  };

  const score1 = scores[person1Name] || 0;
  const score2 = scores[person2Name] || 0;

  return (
    <div className="bg-slate-100/50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
      <h2 className="text-center text-2xl font-bold text-slate-700 dark:text-slate-300 mb-4">Couples Olympics</h2>
      <div className="grid grid-cols-2 gap-4 items-start">
        {/* Person 1 */}
        <div className="flex flex-col items-center space-y-2">
          <input
            type="text"
            value={p1}
            onChange={(e) => setP1(e.target.value)}
            onBlur={handleBlur}
            className="w-full text-center font-bold text-xl bg-transparent border-b-2 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 outline-none transition-colors"
            aria-label="Contestant 1 Name"
          />
          <div className="h-8 flex items-center">
            <TallyMarks count={score1} />
          </div>
        </div>
        {/* Person 2 */}
        <div className="flex flex-col items-center space-y-2">
          <input
            type="text"
            value={p2}
            onChange={(e) => setP2(e.target.value)}
            onBlur={handleBlur}
            className="w-full text-center font-bold text-xl bg-transparent border-b-2 border-slate-300 dark:border-slate-600 focus:border-blue-500 dark:focus:border-blue-400 outline-none transition-colors"
            aria-label="Contestant 2 Name"
          />
           <div className="h-8 flex items-center">
            <TallyMarks count={score2} />
          </div>
        </div>
      </div>
       <div className="text-center mt-4">
        <button
          onClick={onResetScores}
          className="text-xs text-slate-500 hover:text-red-600 dark:hover:text-red-500 transition-colors"
        >
          Reset All Scores
        </button>
      </div>
    </div>
  );
};

export default Scoreboard;
