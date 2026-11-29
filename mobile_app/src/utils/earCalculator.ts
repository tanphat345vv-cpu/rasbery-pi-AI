import { Face } from 'react-native-vision-camera-face-detector';
import { EarMetrics, Point2D } from '../constants/types';

/**
 * Tính khoảng cách Euclid giữa 2 điểm 2D
 */
export function euclideanDistance(p1: Point2D, p2: Point2D): number {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.hypot(dx, dy);
}

/**
 * Tính chỉ số EAR (Eye Aspect Ratio) từ 6 điểm mốc quanh mắt:
 * p0 (góc ngoài), p1 (mí trên ngoài), p2 (mí trên trong),
 * p3 (góc trong), p4 (mí dưới trong), p5 (mí dưới ngoài).
 */
export function calculateEarFromSixPoints(eyePoints: Point2D[]): number {
  if (eyePoints.length < 6) {
    return 0;
  }

  const [p0, p1, p2, p3, p4, p5] = eyePoints;
  const v1 = euclideanDistance(p1, p5);
  const v2 = euclideanDistance(p2, p4);
  const h = euclideanDistance(p0, p3);

  if (h <= 0) {
    return 0;
  }

  return (v1 + v2) / (2.0 * h);
}

/**
 * Trích xuất 6 điểm đại diện từ 16 điểm contour mắt của Google ML Kit:
 * - Góc ngang: index 0 và 8
 * - Cặp dọc ngoài: index 3 (trên) & 13 (dưới)
 * - Cặp dọc trong: index 5 (trên) & 11 (dưới)
 */
export function extractSixPointsFromContour(contour?: Point2D[]): Point2D[] {
  if (!contour || contour.length < 16) {
    return [];
  }

  return [
    contour[0],
    contour[3],
    contour[5],
    contour[8],
    contour[11],
    contour[13],
  ];
}

/**
 * Tính toán EAR riêng biệt cho mắt trái, mắt phải và trung bình từ kết quả ML Kit Face
 */
export function extractEarMetrics(faces: Face[]): EarMetrics {
  if (!faces || faces.length === 0) {
    return {
      faceDetected: false,
      leftEar: 0,
      rightEar: 0,
      avgEar: 0,
    };
  }

  // Chọn khuôn mặt đầu tiên (hoặc lớn nhất) đại diện cho tài xế
  const primaryFace = faces[0];
  const leftContour = primaryFace.contours?.LEFT_EYE;
  const rightContour = primaryFace.contours?.RIGHT_EYE;

  const leftPoints = extractSixPointsFromContour(leftContour);
  const rightPoints = extractSixPointsFromContour(rightContour);

  if (leftPoints.length < 6 || rightPoints.length < 6) {
    return {
      faceDetected: true,
      leftEar: 0,
      rightEar: 0,
      avgEar: 0,
    };
  }

  const leftEar = calculateEarFromSixPoints(leftPoints);
  const rightEar = calculateEarFromSixPoints(rightPoints);
  const avgEar = (leftEar + rightEar) / 2.0;

  return {
    faceDetected: true,
    leftEar,
    rightEar,
    avgEar,
  };
}
