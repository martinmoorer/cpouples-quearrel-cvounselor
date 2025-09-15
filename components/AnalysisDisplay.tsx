import React, { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { RecordingState } from '../types';
import { Icon } from './Icon';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';

interface AnalysisDisplayProps {
  analysis: string;
  recordingState: RecordingState;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400">
      <Icon name="loader" className="w-12 h-12 animate-spin text-blue-600" />
      <p className="mt-4 text-lg font-semibold">Analyzing the argument...</p>
      <p className="text-sm">Our AI counselor is carefully considering all sides.</p>
    </div>
);


const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, recordingState, error }) => {
  const { isSpeaking, speak, cancel, isSupported } = useSpeechSynthesis();

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      cancel();
    } else {
      // Remove markdown for a cleaner text-to-speech experience
      const cleanText = analysis.replace(/[`*#>[\]_]/g, '');
      speak(cleanText);
    }
  };

  // Stop speaking if analysis changes
  useEffect(() => {
    cancel();
  }, [analysis, cancel]);

  const showPlayButton = isSupported && recordingState === RecordingState.FINISHED && !error && analysis;

  return (
    <div className="flex flex-col space-y-4">
       <div className="flex justify-between items-center">
         <h2 className="text-2xl font-bold flex items-center gap-2 text-slate-800 dark:text-slate-200">
          <Icon name="analysis" className="w-6 h-6" />
          AI Counselor's Verdict
        </h2>
        {showPlayButton && (
           <button
             onClick={handleToggleSpeech}
             aria-label={isSpeaking ? 'Stop reading analysis' : 'Read analysis aloud'}
             className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-800 focus:ring-blue-500 transition-colors"
           >
             <Icon name={isSpeaking ? 'pause' : 'play'} className="w-6 h-6" />
           </button>
         )}
       </div>
      <div className="bg-slate-100 dark:bg-slate-700/50 rounded-lg p-4 h-96 overflow-y-auto border border-slate-200 dark:border-slate-700 prose prose-slate dark:prose-invert max-w-none prose-headings:mt-4 prose-headings:mb-2 prose-p:my-2">
        {recordingState === RecordingState.PROCESSING && <LoadingSpinner />}
        {error && <p className="text-red-500">{error}</p>}
        {recordingState === RecordingState.FINISHED && !error && analysis && (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {analysis}
          </ReactMarkdown>
        )}
        {(recordingState === RecordingState.IDLE || recordingState === RecordingState.LISTENING) && !error && (
            <div className="flex items-center justify-center h-full text-slate-400 dark:text-slate-500">
                <p>Analysis will appear here after the conversation.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisDisplay;