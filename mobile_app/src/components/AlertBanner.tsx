import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ALERT_STYLE_MAP } from '../constants/colors';
import { AlertLevel } from '../constants/types';

interface AlertBannerProps {
  alertLevel: AlertLevel;
  closedDurationMs: number;
}

/**
 * Thanh cảnh báo trên cùng: đổi màu nền theo 3 cấp (Vàng / Cam / Đỏ)
 */
export const AlertBanner: React.FC<AlertBannerProps> = ({
  alertLevel,
  closedDurationMs,
}) => {
  const styleConfig = ALERT_STYLE_MAP[alertLevel];
  const secondsText = (closedDurationMs / 1000).toFixed(1);

  return (
    <View style={[styles.banner, { backgroundColor: styleConfig.bg }]}>
      <Text style={[styles.title, { color: styleConfig.text }]}>
        {styleConfig.title}
      </Text>
      {closedDurationMs > 0 && alertLevel !== 'normal' && alertLevel !== 'no_face' && (
        <Text style={[styles.subtitle, { color: styleConfig.text }]}>
          Thời gian nhắm mắt: {secondsText}s
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 0.4,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '600',
  },
});
