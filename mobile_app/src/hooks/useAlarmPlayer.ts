import { useCallback, useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import { TIME_THRESHOLDS_MS } from '../constants/thresholds';

const ALARM_SOUND = require('../../assets/alarms/alarm.mp3');

/**
 * Hook quản lý phát âm thanh cảnh báo alarm.mp3 offline với cơ chế cooldown
 */
export function useAlarmPlayer(cooldownMs: number = TIME_THRESHOLDS_MS.ALARM_COOLDOWN) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const isPlayingRef = useRef(false);
  const lastTriggerTimeRef = useRef(0);

  useEffect(() => {
    let isMounted = true;

    async function initAudio() {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
          shouldDuckAndroid: false,
        });

        const { sound } = await Audio.Sound.createAsync(ALARM_SOUND, {
          shouldPlay: false,
          volume: 1.0,
        });

        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            isPlayingRef.current = status.isPlaying;
          }
        });

        if (isMounted) {
          soundRef.current = sound;
        } else {
          await sound.unloadAsync();
        }
      } catch (error) {
        console.warn('[useAlarmPlayer] Không thể tải file alarm.mp3:', error);
      }
    }

    initAudio();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
        soundRef.current = null;
      }
    };
  }, []);

  const playAlarm = useCallback(async () => {
    const sound = soundRef.current;
    if (!sound) return;

    const now = Date.now();
    if (isPlayingRef.current) return;
    if (now - lastTriggerTimeRef.current < cooldownMs) return;

    try {
      lastTriggerTimeRef.current = now;
      isPlayingRef.current = true;
      await sound.setPositionAsync(0);
      await sound.playAsync();
    } catch (error) {
      isPlayingRef.current = false;
      console.warn('[useAlarmPlayer] Lỗi phát âm thanh:', error);
    }
  }, [cooldownMs]);

  const stopAlarm = useCallback(async () => {
    const sound = soundRef.current;
    if (!sound || !isPlayingRef.current) return;

    try {
      await sound.stopAsync();
      isPlayingRef.current = false;
    } catch (error) {
      console.warn('[useAlarmPlayer] Lỗi dừng âm thanh:', error);
    }
  }, []);

  return { playAlarm, stopAlarm };
}
