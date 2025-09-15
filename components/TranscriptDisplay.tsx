
import React from 'react';
import { Icon } from './Icon';

interface TranscriptDisplayProps {
  transcript: string;
  interimTranscript: string;
}

const TranscriptDisplay: React.FC<TranscriptDisplayProps> = ({ transcript, interimTranscript }) => {
  return (
    <div className="flex flex-col space-y-4">
      <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200">
        <Icon name="transcript" className="w-6 h-6" />
        Conversation Transcript
      </h2>
      <div className="bg-slate-100 dark:bg-slate-700/50 rounded-lg p-4 h-96 overflow-y-auto border border-slate-200 dark:border-slate-700 prose prose-slate dark:prose-invert max-w-none">
        <p>{transcript}</p>
        <p className="text-slate-500 dark:text-slate-400">{interimTranscript}</p>
        {!transcript && !interimTranscript && (
             <div className="flex items-center justify-center h-full text-slate-400 dark:text-slate-500">
                <p>Waiting for conversation to begin...</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default TranscriptDisplay;
