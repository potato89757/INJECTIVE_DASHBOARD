import { useCallback } from 'react';


const globalAudio = new Audio('/sounds/click.mp3');
globalAudio.preload = 'auto'; // 强制预加载

export default function useClickSound() {
  const playSound = useCallback(() => {
    try {
      // 即播放
      if (globalAudio.paused) {
        globalAudio.play().catch(() => {});
      } else {
        // 如果正在播放，强制切回开头，实现连发效果
        globalAudio.currentTime = 0;
        globalAudio.play().catch(() => {});
      }
    } catch (error) {
      console.error(error);
    }
  }, []);

  return playSound;
}