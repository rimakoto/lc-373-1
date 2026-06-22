import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Pencil, X, Clock, Check } from 'lucide-react';
import { useTimerStore } from '@/store/useTimerStore';
import { formatTime, mmSsToSeconds, secondsToMmSs } from '@/types';

interface FlavorTabsProps {
  onEdit: (flavorId: string) => void;
}

export default function FlavorTabs({ onEdit }: FlavorTabsProps) {
  const { flavors, currentFlavorId, setCurrentFlavor, status } = useTimerStore();
  const isRunning = status === 'running' || status === 'paused';

  return (
    <div className="w-full overflow-x-auto scrollbar-hide pb-3 -mx-4 px-4">
      <div className="flex gap-3 min-w-max justify-center">
        {flavors.map((flavor) => {
          const isActive = currentFlavorId === flavor.id;
          return (
            <motion.div
              key={flavor.id}
              className={`tab-hand relative flex items-center gap-2 px-4 py-2.5 cursor-pointer select-none group ${
                isActive
                  ? 'active text-white'
                  : 'bg-white/80 text-[#3D2B1F] hover:bg-white'
              }`}
              style={{
                backgroundColor: isActive ? flavor.color : undefined,
                minWidth: '160px',
              }}
              onClick={() => !isRunning && setCurrentFlavor(flavor.id)}
              whileHover={!isRunning ? { y: -2 } : {}}
              whileTap={!isRunning ? { scale: 0.97 } : {}}
            >
              <span className="text-2xl">{flavor.emoji}</span>
              <div className="flex flex-col items-start">
                <span className="font-hand text-sm leading-tight whitespace-nowrap">
                  {flavor.name}
                </span>
                <span
                  className={`text-xs font-medium ${
                    isActive ? 'text-white/90' : 'text-[#3D2B1F]/60'
                  }`}
                >
                  {formatTime(flavor.duration)}
                </span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isRunning) onEdit(flavor.id);
                }}
                disabled={isRunning}
                className={`ml-1 p-1 rounded-full transition-all ${
                  isRunning
                    ? 'opacity-30 cursor-not-allowed'
                    : isActive
                    ? 'text-white/80 hover:bg-white/20 hover:text-white'
                    : 'text-[#3D2B1F]/50 hover:bg-black/5 hover:text-[#3D2B1F]'
                }`}
                title={isRunning ? '计时进行中无法修改' : '自定义时长'}
              >
                <Pencil size={14} />
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

interface EditModalProps {
  open: boolean;
  flavorId: string | null;
  onClose: () => void;
}

export function EditModal({ open, flavorId, onClose }: EditModalProps) {
  const { flavors, updateFlavorDuration } = useTimerStore();
  const flavor = flavors.find((f) => f.id === flavorId);

  const initial = flavor ? secondsToMmSs(flavor.duration) : { minutes: 3, seconds: 0 };
  const [minutes, setMinutes] = useState(initial.minutes);
  const [seconds, setSeconds] = useState(initial.seconds);

  useEffect(() => {
    if (flavor && open) {
      const { minutes: m, seconds: s } = secondsToMmSs(flavor.duration);
      setMinutes(m);
      setSeconds(s);
    }
  }, [flavor, open]);

  if (!flavor) return null;

  const handleSave = () => {
    const total = mmSsToSeconds(minutes, seconds);
    updateFlavorDuration(flavor.id, total);
    onClose();
  };

  const handleMinutesChange = (v: number) => {
    const val = Math.max(0, Math.min(59, Math.floor(v)));
    setMinutes(val);
  };

  const handleSecondsChange = (v: number) => {
    const val = Math.max(0, Math.min(59, Math.floor(v)));
    setSeconds(val);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-[#FFF8E7] w-full max-w-sm hand-drawn-border p-6 relative"
            style={{
              background: 'linear-gradient(135deg, #FFFBF0 0%, #FFF8E7 100%)',
              boxShadow: '8px 8px 0px rgba(61, 43, 31, 0.15)',
            }}
            initial={{ scale: 0.85, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.85, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-1.5 rounded-full text-[#3D2B1F]/60 hover:bg-black/5 hover:text-[#3D2B1F] transition-all"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <span className="text-4xl">{flavor.emoji}</span>
              <div>
                <h3 className="font-hand text-xl text-[#3D2B1F]">{flavor.name}</h3>
                <p className="text-xs text-[#3D2B1F]/50 flex items-center gap-1">
                  <Clock size={12} /> 自定义冲泡时长
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex flex-col items-center">
                <label className="text-xs text-[#3D2B1F]/60 mb-2 font-medium">分钟</label>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleMinutesChange(minutes - 1)}
                    className="w-9 h-9 rounded-lg bg-white hand-drawn-border-alt border-2 text-[#3D2B1F] hover:bg-[#FF6B35] hover:text-white transition-all text-lg font-bold flex items-center justify-center"
                    style={{ borderRadius: '12px 3px 12px 3px' }}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={minutes}
                    onChange={(e) => handleMinutesChange(Number(e.target.value))}
                    className="w-16 h-12 text-center text-2xl font-hand bg-white hand-drawn-border border-2 text-[#3D2B1F] outline-none focus:border-[#FF6B35] transition-colors"
                    style={{ borderRadius: '8px 3px 8px 3px' }}
                    min={0}
                    max={59}
                  />
                  <button
                    onClick={() => handleMinutesChange(minutes + 1)}
                    className="w-9 h-9 rounded-lg bg-white hand-drawn-border-alt border-2 text-[#3D2B1F] hover:bg-[#FF6B35] hover:text-white transition-all text-lg font-bold flex items-center justify-center"
                    style={{ borderRadius: '12px 3px 12px 3px' }}
                  >
                    +
                  </button>
                </div>
              </div>

              <span className="text-3xl font-hand text-[#FF6B35] font-bold pt-5">:</span>

              <div className="flex flex-col items-center">
                <label className="text-xs text-[#3D2B1F]/60 mb-2 font-medium">秒</label>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleSecondsChange(seconds - 1)}
                    className="w-9 h-9 rounded-lg bg-white hand-drawn-border-alt border-2 text-[#3D2B1F] hover:bg-[#FF6B35] hover:text-white transition-all text-lg font-bold flex items-center justify-center"
                    style={{ borderRadius: '12px 3px 12px 3px' }}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={seconds.toString().padStart(2, '0')}
                    onChange={(e) => handleSecondsChange(Number(e.target.value))}
                    className="w-16 h-12 text-center text-2xl font-hand bg-white hand-drawn-border border-2 text-[#3D2B1F] outline-none focus:border-[#FF6B35] transition-colors"
                    style={{ borderRadius: '8px 3px 8px 3px' }}
                    min={0}
                    max={59}
                  />
                  <button
                    onClick={() => handleSecondsChange(seconds + 1)}
                    className="w-9 h-9 rounded-lg bg-white hand-drawn-border-alt border-2 text-[#3D2B1F] hover:bg-[#FF6B35] hover:text-white transition-all text-lg font-bold flex items-center justify-center"
                    style={{ borderRadius: '12px 3px 12px 3px' }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="text-center mb-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-sm font-bold">
                <Clock size={14} />
                共计 {mmSsToSeconds(minutes, seconds)} 秒
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 btn-hand py-2.5 bg-white text-[#3D2B1F] font-hand text-base"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                className="flex-1 btn-hand py-2.5 bg-[#FF6B35] text-white font-hand text-base flex items-center justify-center gap-1.5"
                style={{ borderRadius: '4px 30px 4px 30px / 30px 4px 30px 4px' }}
              >
                <Check size={16} />
                保存
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
