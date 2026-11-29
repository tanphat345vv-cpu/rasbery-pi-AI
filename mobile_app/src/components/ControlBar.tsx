import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/colors';

interface ControlBarProps {
  onReset: () => void;
  isMonitoring: boolean;
  onToggleMonitoring: () => void;
}

/**
 * Thanh điều khiển gồm nút Reset thủ công (đặt lại bộ đếm & tắt còi) và Tạm dừng/Tiếp tục
 */
export const ControlBar: React.FC<ControlBarProps> = ({
  onReset,
  isMonitoring,
  onToggleMonitoring,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          isMonitoring ? styles.pauseButton : styles.resumeButton,
        ]}
        onPress={onToggleMonitoring}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          {isMonitoring ? 'Tạm dừng' : 'Tiếp tục'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.resetButton]}
        onPress={onReset}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Reset thủ công</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  pauseButton: {
    backgroundColor: 'rgba(56, 189, 248, 0.2)',
    borderColor: COLORS.accent,
  },
  resumeButton: {
    backgroundColor: 'rgba(22, 163, 74, 0.25)',
    borderColor: COLORS.status.normal,
  },
  resetButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.25)',
    borderColor: '#EF4444',
  },
  buttonText: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
});
