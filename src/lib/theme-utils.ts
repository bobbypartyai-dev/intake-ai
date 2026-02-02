import type { WidgetConfig } from './types';

export function getThemeColors(config: WidgetConfig) {
  const { theme, primaryColor, accentColor } = config;

  const isLight = theme === 'light';

  return {
    bg: isLight ? '#ffffff' : primaryColor,
    surface: isLight ? '#f8fafc' : adjustBrightness(primaryColor, 15),
    text: isLight ? '#1e293b' : '#f1f5f9',
    textMuted: isLight ? '#64748b' : '#94a3b8',
    accent: accentColor,
    border: isLight ? '#e2e8f0' : 'rgba(255,255,255,0.1)',
    inputBg: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.08)',
    userBubble: accentColor,
    userText: '#ffffff',
    assistantBubble: isLight ? '#f1f5f9' : 'rgba(255,255,255,0.08)',
    assistantText: isLight ? '#1e293b' : '#f1f5f9',
    headerBg: isLight ? '#ffffff' : primaryColor,
  };
}

function adjustBrightness(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}
