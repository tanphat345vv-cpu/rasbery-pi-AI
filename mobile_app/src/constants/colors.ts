import { AlertLevel } from './types';

export const COLORS = {
  background: '#0F1115',
  surface: 'rgba(18, 20, 26, 0.82)',
  border: 'rgba(255, 255, 255, 0.14)',
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A8B8',
  accent: '#38BDF8',

  status: {
    normal: '#16A34A',     // Xanh lá - Tỉnh táo
    drowsy: '#FACC15',     // Vàng - Lờ đờ
    microsleep: '#F97316', // Cam - Giấc ngủ trắng
    sleep: '#DC2626',      // Đỏ - Ngủ gật sâu
    noFace: '#64748B',     // Xám - Không thấy khuôn mặt
  },
} as const;

export const ALERT_STYLE_MAP: Record<
  AlertLevel,
  { bg: string; text: string; label: string; title: string }
> = {
  normal: {
    bg: 'rgba(22, 163, 74, 0.22)',
    text: '#4ADE80',
    label: 'TỈNH TÁO',
    title: 'ĐANG GIÁM SÁT AN TOÀN',
  },
  drowsy: {
    bg: '#FACC15',
    text: '#111827',
    label: 'MẮT LỜ ĐỜ',
    title: 'NHẮC NHỞ: MẮT LỜ ĐỜ / MẤT TẬP TRUNG',
  },
  microsleep: {
    bg: '#F97316',
    text: '#FFFFFF',
    label: 'GIẤC NGỦ TRẮNG',
    title: 'NGUY HIỂM: GIẤC NGỦ TRẮNG!',
  },
  sleep: {
    bg: '#DC2626',
    text: '#FFFFFF',
    label: 'NGỦ GẬT SÂU',
    title: 'CẢNH BÁO: NGỦ GẬT SÂU!',
  },
  no_face: {
    bg: 'rgba(100, 116, 139, 0.35)',
    text: '#E2E8F0',
    label: 'KHÔNG THẤY MẶT',
    title: 'KHÔNG PHÁT HIỆN KHUÔN MẶT',
  },
};
