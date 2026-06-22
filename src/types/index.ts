export interface FlavorConfig {
  id: string;
  name: string;
  emoji: string;
  duration: number;
  color: string;
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';

export const DEFAULT_FLAVORS: FlavorConfig[] = [
  { id: 'braised', name: '经典红烧牛肉面', emoji: '🍜', duration: 180, color: '#FF6B35' },
  { id: 'seafood', name: '海鲜面', emoji: '🦐', duration: 150, color: '#4ECDC4' },
  { id: 'hotsour', name: '酸辣粉', emoji: '🌶️', duration: 300, color: '#E63946' },
  { id: 'dry', name: '干拌面', emoji: '🍝', duration: 240, color: '#8B4513' },
];

export const STORAGE_KEY = 'noodle_timer_flavors';

export function formatTime(seconds: number): string {
  const mins = Math.floor(Math.max(0, seconds) / 60);
  const secs = Math.floor(Math.max(0, seconds) % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function secondsToMmSs(totalSeconds: number): { minutes: number; seconds: number } {
  return {
    minutes: Math.floor(totalSeconds / 60),
    seconds: totalSeconds % 60,
  };
}

export function mmSsToSeconds(minutes: number, seconds: number): number {
  return Math.max(1, minutes * 60 + seconds);
}
