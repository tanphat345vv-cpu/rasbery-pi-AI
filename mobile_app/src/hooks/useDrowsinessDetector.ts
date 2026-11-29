import { useCallback, useRef, useState } from 'react';
import { Face } from 'react-native-vision-camera-face-detector';
import { EAR_THRESHOLDS, TIME_THRESHOLDS_MS } from '../constants/thresholds';
import { AlertLevel, DrowsinessState } from '../constants/types';
import { extractEarMetrics } from '../utils/earCalculator';
import { FpsTracker } from '../utils/fpsTracker';

const INITIAL_STATE: DrowsinessState = {
  alertLevel: 'no_face',
  leftEar: 0,
  rightEar: 0,
  avgEar: 0,
  closedFrames: 0,
  closedDurationMs: 0,
  fps: 0,
  faceDetected: false,
  shouldPlayAlarm: false,
};

/**
 * Hook xử lý trạng thái buồn ngủ theo thời gian thực (ms)
 * - Bắt buộc cả 2 mắt < 0.20 mới tính nhắm mắt (tránh báo ảo nháy 1 mắt)
 * - Phân 3 cấp: Lờ đờ (>=1.0s) -> Giấc ngủ trắng (0.6s-1.4s) -> Ngủ gật sâu (>=1.5s)
 */
export function useDrowsinessDetector() {
  const [state, setState] = useState<DrowsinessState>(INITIAL_STATE);

  const closedStartTimeRef = useRef<number | null>(null);
  const drowsyStartTimeRef = useRef<number | null>(null);
  const closedFramesRef = useRef<number>(0);
  const fpsTrackerRef = useRef<FpsTracker>(new FpsTracker());

  const processFaces = useCallback((faces: Face[]) => {
    const now = Date.now();
    const fps = fpsTrackerRef.current.tick(now);
    const metrics = extractEarMetrics(faces);

    if (!metrics.faceDetected) {
      closedStartTimeRef.current = null;
      drowsyStartTimeRef.current = null;
      closedFramesRef.current = 0;
      setState({
        ...INITIAL_STATE,
        fps,
      });
      return;
    }

    const { leftEar, rightEar, avgEar } = metrics;
    let alertLevel: AlertLevel = 'normal';
    let closedDurationMs = 0;
    let shouldPlayAlarm = false;

    const bothEyesClosed =
      leftEar > 0 &&
      rightEar > 0 &&
      leftEar < EAR_THRESHOLDS.CLOSE &&
      rightEar < EAR_THRESHOLDS.CLOSE;

    const eyesDrowsy =
      avgEar >= EAR_THRESHOLDS.CLOSE && avgEar <= EAR_THRESHOLDS.OPEN;

    if (bothEyesClosed) {
      drowsyStartTimeRef.current = null;
      if (closedStartTimeRef.current === null) {
        closedStartTimeRef.current = now;
      }
      closedFramesRef.current += 1;
      closedDurationMs = now - closedStartTimeRef.current;

      if (closedDurationMs >= TIME_THRESHOLDS_MS.DEEP_SLEEP) {
        alertLevel = 'sleep';
        shouldPlayAlarm = true;
      } else if (closedDurationMs >= TIME_THRESHOLDS_MS.MICROSLEEP) {
        alertLevel = 'microsleep';
      }
    } else if (eyesDrowsy) {
      closedStartTimeRef.current = null;
      if (drowsyStartTimeRef.current === null) {
        drowsyStartTimeRef.current = now;
      }
      closedFramesRef.current += 1;
      closedDurationMs = now - drowsyStartTimeRef.current;

      if (closedDurationMs >= TIME_THRESHOLDS_MS.DROWSY) {
        alertLevel = 'drowsy';
      }
    } else {
      closedStartTimeRef.current = null;
      drowsyStartTimeRef.current = null;
      closedFramesRef.current = 0;
    }

    setState({
      alertLevel,
      leftEar,
      rightEar,
      avgEar,
      closedFrames: closedFramesRef.current,
      closedDurationMs,
      fps,
      faceDetected: true,
      shouldPlayAlarm,
    });
  }, []);

  const reset = useCallback(() => {
    closedStartTimeRef.current = null;
    drowsyStartTimeRef.current = null;
    closedFramesRef.current = 0;
    fpsTrackerRef.current.reset();
    setState((prev) => ({
      ...INITIAL_STATE,
      faceDetected: prev.faceDetected,
      alertLevel: prev.faceDetected ? 'normal' : 'no_face',
    }));
  }, []);

  return { state, processFaces, reset };
}
