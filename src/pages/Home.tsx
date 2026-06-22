import { useState, useEffect } from 'react';
import FlavorTabs, { EditModal } from '@/components/FlavorTabs';
import NoodleBowl from '@/components/NoodleBowl';
import TimerDisplay from '@/components/TimerDisplay';
import ControlButtons from '@/components/ControlButtons';
import { useTimerStore } from '@/store/useTimerStore';
import { useTimerTick } from '@/hooks/useTimerTick';

export default function Home() {
  const {
    initFlavors,
    flavors,
    currentFlavorId,
    remainingTime,
    totalDuration,
    status,
    showChopsticks,
    isShaking,
  } = useTimerStore();

  const [editFlavorId, setEditFlavorId] = useState<string | null>(null);

  useEffect(() => {
    initFlavors();
  }, [initFlavors]);

  useTimerTick();

  const currentFlavor = flavors.find((f) => f.id === currentFlavorId) || flavors[0];
  const progress = totalDuration > 0 ? 1 - remainingTime / totalDuration : 0;
  const isRunning = status === 'running';
  const isWarning = remainingTime <= 30 && (status === 'running' || status === 'finished');

  return (
    <div className="min-h-screen w-full py-6 px-4 sm:px-6 flex flex-col items-center">
      <header className="w-full max-w-3xl text-center mb-6 sm:mb-8">
        <h1
          className="font-hand text-4xl sm:text-5xl md:text-6xl mb-2 text-[#3D2B1F]"
          style={{
            textShadow: '3px 3px 0px rgba(255,107,53,0.15)',
          }}
        >
          🍜 泡面倒计时秒表
        </h1>
        <p className="text-sm sm:text-base text-[#3D2B1F]/50 font-medium">
          选好口味，一键开泡，再也不会错过最佳口感
        </p>
      </header>

      <section className="w-full max-w-3xl mb-6 sm:mb-8">
        <FlavorTabs onEdit={(id) => setEditFlavorId(id)} />
      </section>

      <section className="w-full max-w-xl mb-6 sm:mb-8">
        <TimerDisplay flavorColor={currentFlavor?.color || '#FF6B35'} isWarning={isWarning} />
      </section>

      <section className="w-full max-w-lg mb-8 sm:mb-10 flex-shrink-0">
        <NoodleBowl
          progress={Math.max(0, Math.min(1, progress))}
          isRunning={isRunning}
          isWarning={isWarning}
          showChopsticks={showChopsticks}
          isShaking={isShaking}
          soupColor={currentFlavor?.color || '#8B4513'}
        />
      </section>

      <section className="w-full max-w-md">
        <ControlButtons flavorColor={currentFlavor?.color || '#FF6B35'} />
      </section>

      <footer className="mt-10 sm:mt-14 text-center text-xs text-[#3D2B1F]/30">
        <p>💡 小贴士：点击口味标签旁的铅笔图标可自定义冲泡时长</p>
        <p className="mt-1">数据自动保存在您的浏览器本地</p>
      </footer>

      <EditModal
        open={editFlavorId !== null}
        flavorId={editFlavorId}
        onClose={() => setEditFlavorId(null)}
      />
    </div>
  );
}
