import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { DrowsinessMonitorScreen } from './src/screens/DrowsinessMonitorScreen';

export default function App() {
  // Giữ màn hình luôn sáng trong suốt quá trình lái xe
  useKeepAwake();

  return (
    <>
      <StatusBar style="light" />
      <DrowsinessMonitorScreen />
    </>
  );
}
