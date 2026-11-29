import { useEffect, useState } from 'react';
import { useCameraPermission as useVisionCameraPermission } from 'react-native-vision-camera';

/**
 * Hook quản lý quyền truy cập Camera trên thiết bị Android
 */
export function useCameraPermission() {
  const { hasPermission, requestPermission } = useVisionCameraPermission();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function ensurePermission() {
      if (!hasPermission) {
        await requestPermission();
      }
      if (mounted) {
        setIsChecking(false);
      }
    }

    ensurePermission();
    return () => {
      mounted = false;
    };
  }, [hasPermission, requestPermission]);

  return {
    hasPermission,
    isChecking,
    requestPermission,
  };
}
