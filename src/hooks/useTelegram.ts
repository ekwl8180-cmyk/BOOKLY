import { useEffect } from 'react';

type TelegramUser = {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
};

type TelegramWebApp = {
  initData?: string;
  initDataUnsafe?: { user?: TelegramUser };
  ready?: () => void;
  expand?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  HapticFeedback?: {
    impactOccurred?: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  };
};

function getTelegramWebApp(): TelegramWebApp | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    return window.Telegram?.WebApp;
  } catch {
    return undefined;
  }
}

function getTelegramUser(): TelegramUser | undefined {
  try {
    return getTelegramWebApp()?.initDataUnsafe?.user;
  } catch {
    return undefined;
  }
}

function initializeTelegram(webApp: TelegramWebApp | undefined) {
  if (!webApp) return;

  try { if (typeof webApp.ready === 'function') webApp.ready(); } catch { /* Telegram API may be partially available. */ }
  try { if (typeof webApp.expand === 'function') webApp.expand(); } catch { /* Keep the app usable if Telegram rejects expansion. */ }
  try { if (typeof webApp.setHeaderColor === 'function') webApp.setHeaderColor('#12110f'); } catch { /* Header theming is optional. */ }
  try { if (typeof webApp.setBackgroundColor === 'function') webApp.setBackgroundColor('#12110f'); } catch { /* Background theming is optional. */ }
}

export function useTelegram() {
  const isTelegram = Boolean(getTelegramWebApp());
  useEffect(() => {
    initializeTelegram(getTelegramWebApp());
  }, []);
  const haptic = () => {
    try {
      const feedback = getTelegramWebApp()?.HapticFeedback;
      if (typeof feedback?.impactOccurred === 'function') feedback.impactOccurred('light');
    } catch {
      // Haptics are optional and must never block a booking action.
    }
  };
  const user = getTelegramUser();
  return { isTelegram, user, haptic };
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}
