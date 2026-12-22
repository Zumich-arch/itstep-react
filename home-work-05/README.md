# Todo App 4.0 · EAS Build та OTA

`app.config.ts` вибирає назву, іконку, ідентифікатор застосунку та схему посилань. `eas.json` налаштовує development client, автономний Preview APK і production build. Кожен має власний Update-канал.

З кореня репозиторію виконайте `npm ci`. Щоб підключити Convex, перейдіть до `home-work-05` і запустіть `npx convex dev`. CLI створить `.env.local` і розгорне функції зі схеми `convex/`. Якщо CLI не записав `EXPO_PUBLIC_CONVEX_URL`, додайте URL обраного deployment вручну. Залиште Convex запущеним і в іншому терміналі виконайте з кореня `npm run start -w pv511-05`. Для браузера використайте `npm run web -w pv511-05`.

Без `EXPO_PUBLIC_CONVEX_URL` запускається локальне демонстраційне наповнення в пам’яті. Для перевірки синхронізації відкрийте два клієнти з однаковим URL Convex, додайте завдання в одному та перегляньте список і статистику в другому.

## Налаштування EAS

1. Відкрийте Expo Dashboard і створіть або виберіть проєкт зі slug `pv511-todo-05`. У `home-work-05/.env.local` запишіть його ID як `EAS_PROJECT_ID` і власника як `EAS_PROJECT_OWNER`.
2. Додайте `APP_ENV`, `EAS_PROJECT_ID`, `EAS_PROJECT_OWNER` та `EXPO_PUBLIC_CONVEX_URL` у відповідні середовища development, preview та production у EAS. Для Preview і Production використовуйте доступний з телефону URL хмарного Convex. Бекенд для production розгортається командою `npx convex deploy`.
3. У терміналі для EAS експортуйте `EAS_PROJECT_ID` та `EAS_PROJECT_OWNER` (у PowerShell через `$env:EAS_PROJECT_ID` і `$env:EAS_PROJECT_OWNER`). Із `home-work-05` увійдіть через `npx eas-cli login` і виконайте команди нижче. Після інсталяції APK зробіть видиму зміну в інтерфейсі, опублікуйте update і перезапустіть застосунок двічі, щоб перевірити застосування оновлення.

```sh
npx eas-cli build --platform android --profile preview
npx eas-cli update --platform android --environment preview --channel preview --message "Preview update"
```

Посилання на Preview APK, скріншот EAS Dashboard та підтвердження OTA з’являться після збірки й оновлення в Expo-акаунті. [Документація Expo](https://docs.expo.dev/eas-update/deployment/)
