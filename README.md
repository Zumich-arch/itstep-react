# EAS Build та OTA

Профілі development, preview та production в `eas.json`. Назва, схема й іконка залежать від `APP_ENV`.

```sh
npm ci
npm run web
```

Для хмарної збірки підключіть Expo-проєкт зі slug `pv511-todo-05`. Вкажіть `EAS_PROJECT_ID` та `EAS_PROJECT_OWNER` у середовищі термінала й у налаштуваннях EAS. Для Preview задайте `APP_ENV=preview` та `EXPO_PUBLIC_CONVEX_URL` від хмарного Convex. Бекенд розгортається командою `npx convex deploy`.

```sh
npx eas-cli login
npx eas-cli build --platform android --profile preview
npx eas-cli update --platform android --environment preview --channel preview --message "Preview update"
```

Після збірки встановіть APK і перевірте оновлення. Для здачі ще потрібні посилання на Preview APK і підтвердження OTA.
