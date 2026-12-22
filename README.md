# Todo на Expo

React Native, React і спільний JSON Server.

Запустити API в першому терміналі:

```sh
cd server
npm ci
npm start
```

Запустити Expo у другому терміналі з кореня проєкту:

```sh
cd rn-todo-list
npm ci
npm start
```

Для запуску у браузері використайте `npm run web`. Вебверсія на React запускається з папки `todo-react` через `npm ci` та `npm run dev`.

Для фізичного телефону скопіюйте `rn-todo-list/.env.example` в `rn-todo-list/.env` і вкажіть LAN-адресу комп’ютера. Запустіть API через `npm start -- --host 0.0.0.0`.
