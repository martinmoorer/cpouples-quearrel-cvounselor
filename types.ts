export enum RecordingState {
  IDLE = 'IDLE',
  LISTENING = 'LISTENING',
  PROCESSING = 'PROCESSING',
  FINISHED = 'FINISHED',
}

export interface AnalysisResult {
  winnerName: string;
  analysisMarkdown: string;
}
