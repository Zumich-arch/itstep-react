# Домашні завдання PV511

Рішення для десяти домашніх завдань з архівів і одного варіанта іспиту. Мобільні версії Todo розкладені за номерами, щоб кожну можна було запустити окремо.

## Відповідність завданням у MyStat

У кожну картку MyStat можна вставити посилання на відповідну папку в гілці `archive-homework`.

| Картка в MyStat | Папка | Що в ній |
| --- | --- | --- |
| Вступ до React Native | [home-work-00](home-work-00) | Візитівка на React Native |
| Основні компоненти. Стилізація додатків. | [home-work-01](home-work-01) | Профіль, місто, стилі та звіт |
| Навігація в Expo Router. Використання іконок… | [home-work-03](home-work-03) | Вкладки Todo, іконки, статистика, теми й AsyncStorage |
| Convex + React Native: Бекенд нового покоління… | [home-work-04](home-work-04) | Реактивні завдання й статистика на Convex |
| Деплой і публікація додатків. Налаштування… | [home-work-05](home-work-05) | Dev, Preview і Production. Для підтвердження здачі EAS потрібен Preview APK та перевірка OTA |
| Бібліотека Animated і Reanimated 3 для ство… | [home-work-06](home-work-06) | Анімації Todo та GIF. Проєкт використовує Reanimated 4 у стеку Expo SDK 54 |
| Gesture handler бібліотека управлінням жес… | [home-work-07](home-work-07) | Подвійні тапи, свайп, очищення утриманням і GIF |
| Хук useContext. Практика використання. | [home-work-13](home-work-13) | Світла й темна теми в «Хрестиках-нуликах» |
| Керування станом додатку за допомого… | [home-work-14](home-work-14) | Redux Toolkit, фільтри та збереження завдань |
| Іспит | [exam-library](exam-library) | Library Manager |

Міграція Todo з React на Expo зі спільним JSON Server лежить у [home-work-02](home-work-02). Окрему картку для міграції за назвами на скріншоті визначити не вдалося.

Для картки «React Router v8» і двох карток «Вступна зустріч» потрібні умови завдань. Іспитовий проєкт використовує React Router v8 і відповідає картці «Іспит».

## Запуск

Потрібен Node.js 22.12+ або 24 LTS. Усі Expo-проєкти використовують один lockfile у корені.

```sh
npm ci
npm run start -w pv511-00
```

Параметр `-w` приймає номери від `pv511-00` до `pv511-07`. Для браузера використайте `npm run web -w pv511-00`. Для перевірки типів усіх мобільних робіт виконайте `npm run typecheck --workspaces`.

Вебпроєкти в `home-work-13`, `home-work-14`, `exam-library` та `home-work-02/todo-react` мають власні lockfile. У потрібній папці виконайте `npm ci`, `npm run dev`, `npm run lint` і `npm run build`.

## Вихідний код

Веброзв’язки №13, №14 та іспиту перенесені з відповідних [гілок itstep-react](https://github.com/Zumich-arch/itstep-react/branches).
