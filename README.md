# Домашні завдання PV511

Рішення для десяти домашніх завдань з архівів і одного варіанта іспиту. Мобільні версії Todo розкладені за номерами, щоб кожну можна було запустити окремо.

| Робота | Проєкт |
| --- | --- |
| [00](home-work-00) | Візитівка на React Native |
| [01](home-work-01) | Профіль, місто, навігація та звіт |
| [02](home-work-02) | Перенесення Todo з React на Expo, спільний JSON Server |
| [03](home-work-03) | Вкладки Todo, статистика, теми та AsyncStorage |
| [04](home-work-04) | Реактивні завдання й статистика на Convex |
| [05](home-work-05) | Конфігурація Dev, Preview і Production в EAS |
| [06](home-work-06) | Animated та Reanimated |
| [07](home-work-07) | Подвійні тапи, свайп і очищення утриманням |
| [13](home-work-13) | Світла й темна теми в грі «Хрестики-нулики» |
| [14](home-work-14) | Redux Toolkit, фільтри й збереження завдань |
| [Іспит](exam-library) | Library Manager |

## Запуск

Потрібен Node.js 22.12+ або 24 LTS. Усі Expo-проєкти використовують один lockfile у корені.

```sh
npm ci
npm run start -w pv511-00
```

Параметр `-w` приймає номери від `pv511-00` до `pv511-07`. Для браузера використайте `npm run web -w pv511-00`. Для перевірки типів усіх мобільних робіт виконайте `npm run typecheck --workspaces`.

Вебпроєкти в `home-work-13`, `home-work-14`, `exam-library` та `home-work-02/todo-react` мають власні lockfile. У потрібній папці виконайте `npm ci`, `npm run dev`, `npm run lint` і `npm run build`.

## Публікація

Готова гілка `archive-homework` призначена для репозиторію `Zumich-arch/itstep-react`.

```sh
git push -u origin archive-homework
```

Існуючі веброзв’язки №13, №14 та іспиту перенесені з однойменних гілок цього репозиторію. Автор коду та історія доступні в [itstep-react](https://github.com/Zumich-arch/itstep-react/branches).
