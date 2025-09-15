
import React from 'react';
import { RecordingState } from '../types';
import { Icon } from './Icon';

interface ControlsProps {
  recordingState: RecordingState;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ recordingState, onStart, onStop, onReset }) => {
  const isListening = recordingState === RecordingState.LISTENING;
  const isIdle = recordingState === RecordingState.IDLE;
  const isFinished = recordingState === RecordingState.FINISHED || recordingState === RecordingState.PROCESSING;

  return (
    <div className="flex justify-center items-center space-x-4">
      {isIdle && (
        <button
          onClick={onStart}
          className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-300 ease-in-out flex items-center gap-3 text-xl"
        >
          <Icon name="microphone" className="w-6 h-6" />
          Start Listening
        </button>
      )}

      {isListening && (
        <button
          onClick={onStop}
          className="px-8 py-4 bg-red-600 text-white font-bold rounded-full shadow-lg hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-800 transition-all duration-300 ease-in-out flex items-center gap-3 text-xl animate-pulse"
        >
          <Icon name="stop" className="w-6 h-6" />
          Stop & Analyze
        </button>
      )}
      
      {isFinished && (
         <button
          onClick={onReset}
          className="px-8 py-4 bg-slate-600 text-white font-bold rounded-full shadow-lg hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-slate-300 dark:focus:ring-slate-800 transition-all duration-300 ease-in-out flex items-center gap-3 text-xl"
        >
          <Icon name="reset" className="w-6 h-6" />
          Start New Session
        </button>
      )}
    </div>
  );
};

export default Controls;