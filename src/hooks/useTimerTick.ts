import { useEffect, useRef } from 'react';
import { useTimerStore } from '@/store/useTimerStore';

export function useTimerTick() {
  const { tick, status } = useTimerStore();
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = window.setInterval(() => {
        tick();
      }, 100);
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [status, tick]);
}
