import { motion } from 'framer-motion';
import { useTimerStore } from '@/store/useTimerStore';
import { formatTime } from '@/types';

interface TimerDisplayProps {
  flavorColor: string;
  isWarning: boolean;
}

export default function TimerDisplay({ flavorColor, isWarning }: TimerDisplayProps) {
  const { remainingTime, totalDuration, status } = useTimerStore();

  const displayTime = formatTime(Math.ceil(remainingTime));
  const progress = totalDuration > 0 ? 1 - remainingTime / totalDuration : 0;
  const displayProgress = Math.max(0, Math.min(1, progress));

  const statusText = {
    idle: '准备好了吗？',
    running: '正在冲泡中…',
    paused: '已暂停',
    finished: '泡面好啦！',
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <motion.div
          className="font-hand text-7xl sm:text-8xl md:text-9xl tabular-nums select-none"
          style={{
            background: isWarning
              ? 'linear-gradient(135deg, #FF4444 0%, #FF6B6B 50%, #FF4444 100%)'
              : `linear-gradient(135deg, ${flavorColor} 0%, #FF8C42 50%, ${flavorColor} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.1))',
            letterSpacing: '-2px',
          }}
          animate={
            isWarning && status === 'running'
              ? {
                  scale: [1, 1.03, 1],
                  opacity: 1,
                  y: 0,
                }
              : { opacity: 1, y: 0 }
          }
          transition={{
            duration: isWarning && status === 'running' ? 0.8 : 0.15,
            repeat: isWarning && status === 'running' ? Infinity : 0,
          }}
          key={displayTime}
          initial={{ opacity: 0, y: -5 }}
        >
          {displayTime}
        </motion.div>

        <motion.div
          className="absolute -bottom-3 left-0 h-1.5 rounded-full"
          style={{
            background: isWarning
              ? 'linear-gradient(90deg, #FF4444, #FF6B6B)'
              : `linear-gradient(90deg, ${flavorColor}, #FF8C42)`,
            width: `${displayProgress * 100}%`,
            boxShadow: isWarning
              ? '0 0 10px rgba(255,68,68,0.5)'
              : '0 0 8px rgba(255,107,53,0.3)',
            transition: 'width 0.1s linear, background 0.5s ease',
          }}
        />
      </div>

      <div className="flex items-center gap-2 mt-1">
        <motion.span
          className="px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1.5"
          style={{
            backgroundColor: isWarning
              ? 'rgba(255,68,68,0.12)'
              : status === 'finished'
              ? 'rgba(46,160,67,0.12)'
              : `${flavorColor}15`,
            color: isWarning
              ? '#FF4444'
              : status === 'finished'
              ? '#2EA043'
              : flavorColor,
            border: `1.5px solid ${
              isWarning
                ? 'rgba(255,68,68,0.3)'
                : status === 'finished'
                ? 'rgba(46,160,67,0.3)'
                : `${flavorColor}30`
            }`,
          }}
          animate={
            isWarning && status === 'running'
              ? {
                  boxShadow: [
                    '0 0 0 0 rgba(255,68,68,0.3)',
                    '0 0 0 8px rgba(255,68,68,0)',
                  ],
                }
              : {}
          }
          transition={{
            duration: 1.5,
            repeat: isWarning && status === 'running' ? Infinity : 0,
          }}
        >
          {status === 'idle' && '🍜'}
          {status === 'running' && (isWarning ? '🔥' : '⏳')}
          {status === 'paused' && '⏸️'}
          {status === 'finished' && '🎉'}
          {statusText[status]}
        </motion.span>
      </div>
    </div>
  );
}
