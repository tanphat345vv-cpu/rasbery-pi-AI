import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ALERT_STYLE_MAP, COLORS } from '../constants/colors';
import { EAR_THRESHOLDS } from '../constants/thresholds';
import { DrowsinessState } from '../constants/types';

interface HudOverlayProps {
  state: DrowsinessState;
}

/**
 * Giao diện HUD hiển thị trực tiếp EAR, số frame nhắm, thời gian, FPS và trạng thái
 */
export const HudOverlay: React.FC<HudOverlayProps> = ({ state }) => {
  const {
    alertLevel,
    leftEar,
    rightEar,
    avgEar,
    closedFrames,
    closedDurationMs,
    fps,
    faceDetected,
  } = state;

  const statusMeta = ALERT_STYLE_MAP[alertLevel];

  const earColor = !faceDetected
    ? COLORS.textSecondary
    : avgEar >= EAR_THRESHOLDS.OPEN
    ? COLORS.status.normal
    : avgEar >= EAR_THRESHOLDS.CLOSE
    ? COLORS.status.drowsy
    : COLORS.status.sleep;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.metricBox}>
          <Text style={styles.label}>AVG EAR</Text>
          <Text style={[styles.value, { color: earColor }]}>
            {faceDetected ? avgEar.toFixed(2) : '--'}
          </Text>
          <Text style={styles.subValue}>
            L: {leftEar.toFixed(2)} | R: {rightEar.toFixed(2)}
          </Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.label}>NHẮM MẮT</Text>
          <Text style={styles.value}>
            {(closedDurationMs / 1000).toFixed(1)}s
          </Text>
          <Text style={styles.subValue}>{closedFrames} frames</Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.label}>FPS</Text>
          <Text style={[styles.value, { color: COLORS.accent }]}>
            {fps.toFixed(1)}
          </Text>
          <Text style={styles.subValue}>Real-time</Text>
        </View>
      </View>

      <View style={styles.statusRow}>
        <Text style={styles.statusLabel}>Trạng thái:</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: statusMeta.bg },
          ]}
        >
          <Text style={[styles.statusText, { color: statusMeta.text }]}>
            {statusMeta.label}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  metricBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  value: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  subValue: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statusLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '800',
  },
});
