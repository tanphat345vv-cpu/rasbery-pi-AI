import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AlertBanner } from '../components/AlertBanner';
import { CameraPreview } from '../components/CameraPreview';
import { ControlBar } from '../components/ControlBar';
import { HudOverlay } from '../components/HudOverlay';
import { ALERT_STYLE_MAP, COLORS } from '../constants/colors';
import { useAlarmPlayer } from '../hooks/useAlarmPlayer';
import { useCameraPermission } from '../hooks/useCameraPermission';
import { useDrowsinessDetector } from '../hooks/useDrowsinessDetector';

/**
 * Màn hình giám sát buồn ngủ chính (Camera + HUD + Cảnh báo 3 cấp + Nút Reset)
 */
export const DrowsinessMonitorScreen: React.FC = () => {
  const { hasPermission, isChecking, requestPermission } = useCameraPermission();
  const { state, processFaces, reset } = useDrowsinessDetector();
  const { playAlarm, stopAlarm } = useAlarmPlayer();
  const [isMonitoring, setIsMonitoring] = useState(true);

  useEffect(() => {
    if (!isMonitoring) {
      stopAlarm();
      return;
    }

    if (state.shouldPlayAlarm) {
      playAlarm();
    } else if (state.alertLevel === 'normal' || state.alertLevel === 'no_face') {
      stopAlarm();
    }
  }, [isMonitoring, state.shouldPlayAlarm, state.alertLevel, playAlarm, stopAlarm]);

  const handleManualReset = useCallback(() => {
    reset();
    stopAlarm();
  }, [reset, stopAlarm]);

  const handleToggleMonitoring = useCallback(() => {
    setIsMonitoring((prev) => {
      const next = !prev;
      if (!next) {
        stopAlarm();
      }
      return next;
    });
  }, [stopAlarm]);

  if (isChecking) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.infoText}>Đang kiểm tra quyền Camera...</Text>
      </SafeAreaView>
    );
  }

  if (!hasPermission) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.infoText}>
          Ứng dụng cần quyền truy cập Camera trước để phát hiện buồn ngủ.
        </Text>
        <TouchableOpacity style={styles.permButton} onPress={requestPermission}>
          <Text style={styles.permButtonText}>Cấp quyền Camera</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const isAlertActive =
    isMonitoring &&
    (state.alertLevel === 'drowsy' ||
      state.alertLevel === 'microsleep' ||
      state.alertLevel === 'sleep');

  const overlayBorderColor = isAlertActive
    ? ALERT_STYLE_MAP[state.alertLevel].bg
    : 'transparent';

  return (
    <View style={styles.root}>
      <CameraPreview
        isActive={isMonitoring}
        onFacesDetected={processFaces}
      />

      {/* Viền phát sáng cảnh báo theo mức độ (Vàng / Cam / Đỏ) */}
      {isAlertActive && (
        <View
          pointerEvents="none"
          style={[
            styles.alertFrame,
            { borderColor: overlayBorderColor },
          ]}
        />
      )}

      <SafeAreaView style={styles.overlayContainer}>
        <View style={styles.topSection}>
          <AlertBanner
            alertLevel={isMonitoring ? state.alertLevel : 'no_face'}
            closedDurationMs={state.closedDurationMs}
          />
        </View>

        <View style={styles.bottomSection}>
          <HudOverlay state={state} />
          <ControlBar
            onReset={handleManualReset}
            isMonitoring={isMonitoring}
            onToggleMonitoring={handleToggleMonitoring}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  infoText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    textAlign: 'center',
  },
  permButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  permButtonText: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  alertFrame: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 8,
    zIndex: 1,
  },
  overlayContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    zIndex: 2,
  },
  topSection: {
    marginTop: 12,
  },
  bottomSection: {
    gap: 12,
    marginBottom: 8,
  },
});
