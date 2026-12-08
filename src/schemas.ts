import { z } from "zod";

const required = z.string().trim().min(1, "Заповніть це поле");
const positive = z.number({ error: "Введіть число" }).int("Потрібне ціле число").min(1, "Мінімум 1");

export const bookSchema = z.object({
  title: required,
  author: required,
  publisher: required,
  year: positive,
  pages: positive,
  copies: z.number({ error: "Введіть число" }).int("Потрібне ціле число").min(0, "Мінімум 0"),
});

export const visitorSchema = z.object({
  fullName: required,
  phone: required.regex(/^[0-9 -]*[0-9][0-9 -]*$/, "Введіть номер цифрами, пробілами та дефісами"),
});

export const cardSchema = z.object({
  visitorId: z.string().min(1, "Оберіть відвідувача"),
  bookId: z.string().min(1, "Оберіть книгу"),
});
