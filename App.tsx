
import React, { useState, useCallback, useEffect } from 'react';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { analyzeQuarrel } from './services/geminiService';
import Header from './components/Header';
import Controls from './components/Controls';
import TranscriptDisplay from './components/TranscriptDisplay';
import AnalysisDisplay from './components/AnalysisDisplay';
import Scoreboard from './components/Scoreboard';
import WinnerDisplay from './components/WinnerDisplay';
import { RecordingState, AnalysisResult } from './types';

export default function App() {
  const [analysis, setAnalysis] = useState<string>('');
  const [winner, setWinner] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recordingState, setRecordingState] = useState<RecordingState>(RecordingState.IDLE);

  const [person1Name, setPerson1Name] = useState('Person A');
  const [person2Name, setPerson2Name] = useState('Person B');
  const [scores, setScores] = useState<{ [key: string]: number }>({});


  // Load names and scores from localStorage on initial render
  useEffect(() => {
    try {
      const savedNames = localStorage.getItem('couple-olympics-names');
      if (savedNames) {
        const { p1, p2 } = JSON.parse(savedNames);
        setPerson1Name(p1 || 'Person A');
        setPerson2Name(p2 || 'Person B');
      }
      const savedScores = localStorage.getItem('couple-olympics-scores');
      if (savedScores) {
        setScores(JSON.parse(savedScores));
      }
    } catch (e) {
      console.error("Failed to load data from localStorage", e);
    }
  }, []);

  const {
    transcript,
    interimTranscript,
    startListening,
    stopListening,
    resetTranscript,
    error: recognitionError,
  } = useSpeechRecognition();

  const handleStart = useCallback(() => {
    resetTranscript();
    setAnalysis('');
    setError(null);
    setWinner(null);
    setRecordingState(RecordingState.LISTENING);
    startListening();
  }, [resetTranscript, startListening]);

  const handleStop = useCallback(async () => {
    setRecordingState(RecordingState.PROCESSING);
    stopListening();
    if (transcript.trim().length < 20) {
      setError("The conversation is too short. Please record a more substantial discussion for a fair verdict.");
      setRecordingState(RecordingState.IDLE);
      return;
    }
    try {
      setError(null);
      const result: AnalysisResult = await analyzeQuarrel(transcript, person1Name, person2Name);
      setAnalysis(result.analysisMarkdown);
      setWinner(result.winnerName);

      if (result.winnerName && result.winnerName !== 'Tie') {
        setScores(prevScores => {
          const newScores = {
            ...prevScores,
            [result.winnerName]: (prevScores[result.winnerName] || 0) + 1,
          };
          localStorage.setItem('couple-olympics-scores', JSON.stringify(newScores));
          return newScores;
        });
      }

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Analysis failed: ${errorMessage}`);
      setWinner(null);
    } finally {
      setRecordingState(RecordingState.FINISHED);
    }
  }, [stopListening, transcript, person1Name, person2Name]);
  
  const handleReset = useCallback(() => {
    resetTranscript();
    setAnalysis('');
    setError(null);
    setWinner(null);
    setRecordingState(RecordingState.IDLE);
  }, [resetTranscript]);

  const handleNameChange = (p1: string, p2: string) => {
    const newScores = { ...scores };
    // If names are being swapped, swap scores too.
    if(p1 === person2Name && p2 === person1Name) {
        const tempScore1 = scores[person1Name] || 0;
        const tempScore2 = scores[person2Name] || 0;
        newScores[p1] = tempScore2;
        newScores[p2] = tempScore1;
        setScores(newScores);
        localStorage.setItem('couple-olympics-scores', JSON.stringify(newScores));
    }
    
    setPerson1Name(p1);
    setPerson2Name(p2);
    localStorage.setItem('couple-olympics-names', JSON.stringify({ p1, p2 }));
  };

  const handleResetScores = () => {
    if (window.confirm("Are you sure you want to reset all scores and start a new season?")) {
        setScores({});
        localStorage.removeItem('couple-olympics-scores');
    }
  };


  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8 max-w-4xl">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 md:p-8 space-y-8">
          
           <Scoreboard 
             person1Name={person1Name}
             person2Name={person2Name}
             scores={scores}
             onNameChange={handleNameChange}
             onResetScores={handleResetScores}
           />
          
          <div className="text-center">
            <p className="text-slate-600 dark:text-slate-400">
              When ready, press "Start Listening". When the argument is over, press "Stop & Analyze" to get the verdict.
            </p>
            {recognitionError && <p className="text-red-500 mt-2">{recognitionError}</p>}
          </div>

          <Controls
            recordingState={recordingState}
            onStart={handleStart}
            onStop={handleStop}
            onReset={handleReset}
          />

          {winner && recordingState === RecordingState.FINISHED && !error && (
            <WinnerDisplay winnerName={winner} />
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TranscriptDisplay
              transcript={transcript}
              interimTranscript={interimTranscript}
            />
            <AnalysisDisplay
              analysis={analysis}
              recordingState={recordingState}
              error={error}
            />
          </div>
          
          <div className="text-center text-xs text-slate-400 dark:text-slate-500 pt-4 border-t border-slate-200 dark:border-slate-700">
            <p><strong>Disclaimer:</strong> This tool is for entertainment purposes and is not a substitute for professional relationship counseling. The AI analysis is based on the provided transcript and may not capture the full context of the relationship.</p>
          </div>
        </div>
      </main>
    </div>
  );
}