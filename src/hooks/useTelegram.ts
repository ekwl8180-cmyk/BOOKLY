import { useEffect } from 'react';
import WebApp from '@twa-dev/sdk';

export function useTelegram() {
  const isTelegram = typeof window !== 'undefined' && Boolean(window.Telegram?.WebApp?.initData);
  useEffect(() => {
    if (!isTelegram) return;
    WebApp.ready();
    WebApp.expand();
    WebApp.setHeaderColor('#12110f');
    WebApp.setBackgroundColor('#12110f');
  }, [isTelegram]);
  const haptic = () => { if (isTelegram) WebApp.HapticFeedback.impactOccurred('light'); };
  const user = isTelegram ? WebApp.initDataUnsafe.user : undefined;
  return { isTelegram, user, haptic };
}

declare global { interface Window { Telegram?: { WebApp?: { initData?: string } } } }
