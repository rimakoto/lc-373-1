import { Play, Pause, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTimerStore } from '@/store/useTimerStore';

interface ControlButtonsProps {
  flavorColor: string;
}

export default function ControlButtons({ flavorColor }: ControlButtonsProps) {
  const { status, startTimer, pauseTimer, resetTimer } = useTimerStore();

  const isRunning = status === 'running';
  const isFinished = status === 'finished';
  const isIdle = status === 'idle';
  const canStart = !isFinished && status !== 'running';

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-5 flex-wrap">
      <motion.button
        onClick={resetTimer}
        disabled={isIdle}
        className="btn-hand flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-white text-[#3D2B1F] font-hand text-lg sm:text-xl disabled:opacity-40 disabled:cursor-not-allowed"
        whileHover={!isIdle ? { scale: 1.03 } : {}}
        whileTap={!isIdle ? { scale: 0.97 } : {}}
        style={{ borderRadius: '4px 30px 4px 30px / 30px 4px 30px 4px' }}
      >
        <RotateCcw size={22} strokeWidth={2.2} />
        重置
      </motion.button>

      <motion.button
        onClick={isRunning ? pauseTimer : startTimer}
        disabled={!canStart && !isRunning}
        className="btn-hand flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 text-white font-hand text-xl sm:text-2xl disabled:opacity-40 disabled:cursor-not-allowed"
        style={{
          backgroundColor: isFinished ? '#2EA043' : flavorColor,
          borderRadius: '30px 4px 30px 4px / 4px 30px 4px 30px',
          boxShadow: isRunning
            ? `4px 4px 0px rgba(61, 43, 31, 0.2), inset 0 0 20px rgba(0,0,0,0.1)`
            : undefined,
        }}
        whileHover={canStart || isRunning ? { scale: 1.04 } : {}}
        whileTap={canStart || isRunning ? { scale: 0.96 } : {}}
      >
        {isRunning ? (
          <>
            <Pause size={26} strokeWidth={2.5} fill="currentColor" />
            暂停
          </>
        ) : isFinished ? (
          <>
            <Play size={26} strokeWidth={2.5} fill="currentColor" />
            再来一次
          </>
        ) : (
          <>
            <Play size={26} strokeWidth={2.5} fill="currentColor" />
            开始
          </>
        )}
      </motion.button>
    </div>
  );
}
