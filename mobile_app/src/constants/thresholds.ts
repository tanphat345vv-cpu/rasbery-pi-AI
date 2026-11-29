import { FrameFaceDetectionOptions } from 'react-native-vision-camera-face-detector';
export const EAR_THRESHOLDS = {
  CLOSE: 0.2, // Cả 2 mắt < 0.20 mới tính là nhắm mắt
  OPEN: 0.25, // > 0.25 tính là mở mắt tỉnh táo
} as const;

/**
 * Ngưỡng thời gian nhắm mắt liên tục (tính theo mili-giây để ổn định khi FPS dao động)
 */
export const TIME_THRESHOLDS_MS = {
  DROWSY: 1000,       // >= 1.0s mắt lờ đờ (0.20 <= avgEAR <= 0.25) -> Nền Vàng
  MICROSLEEP: 600,    // 0.6s -> < 1.5s nhắm cả 2 mắt -> Nền Cam
  DEEP_SLEEP: 1500,   // >= 1.5s nhắm cả 2 mắt -> Nền Đỏ + Hú còi
  ALARM_COOLDOWN: 3000, // Thời gian giãn cách giữa các lần phát alarm.mp3
} as const;

/**
 * Cấu hình ML Kit Face Detection chạy offline trên thiết bị
 * Bắt buộc bật contourMode: 'all' để lấy đủ 16 điểm viền mắt cho từng bên
 */
export const FACE_DETECTION_OPTIONS: FrameFaceDetectionOptions = {
  performanceMode: 'fast',
  contourMode: 'all',
  landmarkMode: 'none',
  classificationMode: 'none',
  minFaceSize: 0.2,
};
