interface TelegramWebAppUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

interface TelegramWebAppInitData {
  user?: TelegramWebAppUser;
}

interface TelegramHapticFeedback {
  impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void;
  notificationOccurred(type: 'error' | 'success' | 'warning'): void;
}

interface TelegramCloudStorage {
  getItem(key: string, callback: (err: string | null, value?: string) => void): void;
  setItem(key: string, value: string, callback?: (err: string | null, ok?: boolean) => void): void;
}

interface TelegramWebApp {
  ready(): void;
  expand(): void;
  initDataUnsafe: TelegramWebAppInitData;
  HapticFeedback: TelegramHapticFeedback;
  CloudStorage: TelegramCloudStorage;
  colorScheme: 'light' | 'dark';
}

interface TelegramGlobal {
  WebApp: TelegramWebApp;
}

declare global {
  interface Window {
    Telegram?: TelegramGlobal;
  }
}

export {};
