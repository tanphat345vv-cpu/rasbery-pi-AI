import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Camera,
  useCameraDevice,
  useFrameProcessor,
} from 'react-native-vision-camera';
import {
  Face,
  useFaceDetector,
} from 'react-native-vision-camera-face-detector';
import { Worklets } from 'react-native-worklets-core';
import { FACE_DETECTION_OPTIONS } from '../constants/thresholds';
import { COLORS } from '../constants/colors';

interface CameraPreviewProps {
  isActive: boolean;
  onFacesDetected: (faces: Face[]) => void;
}

/**
 * Component Camera trước sử dụng Vision Camera v4 + ML Kit Face Detector (Worklet)
 */
export const CameraPreview: React.FC<CameraPreviewProps> = ({
  isActive,
  onFacesDetected,
}) => {
  const device = useCameraDevice('front');
  const { detectFaces } = useFaceDetector(FACE_DETECTION_OPTIONS);

  const handleDetectedFacesOnJS = Worklets.createRunOnJS(onFacesDetected);

  const frameProcessor = useFrameProcessor(
    (frame) => {
      'worklet';
      const faces = detectFaces(frame);
      handleDetectedFacesOnJS(faces);
    },
    [detectFaces, handleDetectedFacesOnJS]
  );

  if (!device) {
    return (
      <View style={styles.fallbackContainer}>
        <Text style={styles.fallbackText}>
          Không tìm thấy Camera trước trên thiết bị
        </Text>
      </View>
    );
  }

  return (
    <Camera
      style={StyleSheet.absoluteFill}
      device={device}
      isActive={isActive}
      frameProcessor={frameProcessor}
      pixelFormat="yuv"
    />
  );
};

const styles = StyleSheet.create({
  fallbackContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  fallbackText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    textAlign: 'center',
  },
});
