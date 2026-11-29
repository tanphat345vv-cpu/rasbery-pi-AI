export interface Point2D {
  x: number;
  y: number;
}

export type AlertLevel = 'normal' | 'drowsy' | 'microsleep' | 'sleep' | 'no_face';

export interface EarMetrics {
  faceDetected: boolean;
  leftEar: number;
  rightEar: number;
  avgEar: number;
}

export interface DrowsinessState {
  alertLevel: AlertLevel;
  leftEar: number;
  rightEar: number;
  avgEar: number;
  closedFrames: number;
  closedDurationMs: number;
  fps: number;
  faceDetected: boolean;
  shouldPlayAlarm: boolean;
}
