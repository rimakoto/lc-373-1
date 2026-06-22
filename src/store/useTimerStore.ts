import { create } from 'zustand';
import { DEFAULT_FLAVORS, FlavorConfig, STORAGE_KEY, TimerStatus } from '@/types';

interface TimerState {
  flavors: FlavorConfig[];
  currentFlavorId: string;
  remainingTime: number;
  status: TimerStatus;
  totalDuration: number;
  showChopsticks: boolean;
  isShaking: boolean;

  initFlavors: () => void;
  setCurrentFlavor: (id: string) => void;
  updateFlavorDuration: (id: string, duration: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tick: () => void;
  finishTimer: () => void;
  setShowChopsticks: (show: boolean) => void;
  setIsShaking: (shaking: boolean) => void;
}

function loadFlavorsFromStorage(): FlavorConfig[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as FlavorConfig[];
      const merged = DEFAULT_FLAVORS.map((defaultFlavor) => {
        const found = parsed.find((f) => f.id === defaultFlavor.id);
        return found ? { ...defaultFlavor, duration: found.duration } : defaultFlavor;
      });
      return merged;
    }
  } catch (e) {
    console.warn('Failed to load flavors from storage:', e);
  }
  return DEFAULT_FLAVORS;
}

function saveFlavorsToStorage(flavors: FlavorConfig[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flavors));
  } catch (e) {
    console.warn('Failed to save flavors to storage:', e);
  }
}

export const useTimerStore = create<TimerState>((set, get) => ({
  flavors: DEFAULT_FLAVORS,
  currentFlavorId: DEFAULT_FLAVORS[0].id,
  remainingTime: DEFAULT_FLAVORS[0].duration,
  status: 'idle',
  totalDuration: DEFAULT_FLAVORS[0].duration,
  showChopsticks: false,
  isShaking: false,

  initFlavors: () => {
    const flavors = loadFlavorsFromStorage();
    const current = flavors[0];
    set({
      flavors,
      currentFlavorId: current.id,
      remainingTime: current.duration,
      totalDuration: current.duration,
    });
  },

  setCurrentFlavor: (id: string) => {
    const flavor = get().flavors.find((f) => f.id === id);
    if (!flavor) return;
    set({
      currentFlavorId: id,
      remainingTime: flavor.duration,
      totalDuration: flavor.duration,
      status: 'idle',
      showChopsticks: false,
      isShaking: false,
    });
  },

  updateFlavorDuration: (id: string, duration: number) => {
    const newFlavors = get().flavors.map((f) =>
      f.id === id ? { ...f, duration } : f
    );
    saveFlavorsToStorage(newFlavors);
    const updates: Partial<TimerState> = { flavors: newFlavors };
    if (get().currentFlavorId === id && get().status === 'idle') {
      updates.remainingTime = duration;
      updates.totalDuration = duration;
    }
    set(updates);
  },

  startTimer: () => {
    const state = get();
    if (state.status === 'finished') return;
    if (state.status === 'idle') {
      set({
        status: 'running',
        showChopsticks: false,
        isShaking: false,
      });
    } else if (state.status === 'paused') {
      set({ status: 'running' });
    }
  },

  pauseTimer: () => {
    if (get().status === 'running') {
      set({ status: 'paused' });
    }
  },

  resetTimer: () => {
    const flavor = get().flavors.find((f) => f.id === get().currentFlavorId);
    if (!flavor) return;
    set({
      remainingTime: flavor.duration,
      totalDuration: flavor.duration,
      status: 'idle',
      showChopsticks: false,
      isShaking: false,
    });
  },

  tick: () => {
    const state = get();
    if (state.status !== 'running') return;
    const newTime = state.remainingTime - 0.1;
    if (newTime <= 0) {
      set({ remainingTime: 0 });
      get().finishTimer();
    } else {
      set({ remainingTime: newTime });
    }
  },

  finishTimer: () => {
    set({
      status: 'finished',
      showChopsticks: true,
      isShaking: true,
    });
    setTimeout(() => {
      set({ isShaking: false });
    }, 500);
  },

  setShowChopsticks: (show: boolean) => set({ showChopsticks: show }),
  setIsShaking: (shaking: boolean) => set({ isShaking: shaking }),
}));
