export const BUSINESS_CONFIG = {
  // ID владельца оставлен как настройка для будущего серверного уведомления. В статичном приложении на GitHub Pages
  // его нельзя использовать для безопасной отправки сообщений: для этого нужен отдельный сервер, который хранит
  // секрет бота вне публичного кода и проверяет запросы. Сейчас уведомления работают только в демонстрационном режиме.
  ownerTelegramId: '123456789',
  ownerTelegramUsername: 'your_business_username',
  businessName: 'BOOKLY Barbershop',
  notificationMode: 'demo',
} as const;
