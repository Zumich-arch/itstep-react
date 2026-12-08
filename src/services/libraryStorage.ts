import type { Library } from "../types";

const storageKey = "library-manager-v1";

const seed: Library = {
  books: [
    { id: "К-01", title: "Кобзар", author: "Тарас Шевченко", year: 1840, publisher: "Основи", pages: 352, copies: 2 },
    { id: "К-02", title: "Лісова пісня", author: "Леся Українка", year: 1911, publisher: "Віхола", pages: 144, copies: 1 },
    { id: "К-03", title: "Тіні забутих предків", author: "Михайло Коцюбинський", year: 1911, publisher: "Фоліо", pages: 128, copies: 3 },
    { id: "К-04", title: "Місто", author: "Валер’ян Підмогильний", year: 1928, publisher: "Віхола", pages: 320, copies: 0 },
    { id: "К-05", title: "Захар Беркут", author: "Іван Франко", year: 1883, publisher: "Фоліо", pages: 224, copies: 4 },
  ],
  visitors: [
    { id: "В-01", fullName: "Олена Савчук", phone: "050 555-01-01" },
    { id: "В-02", fullName: "Микола Бондар", phone: "050 555-01-02" },
    { id: "В-03", fullName: "Ірина Коваль", phone: "050 555-01-03" },
    { id: "В-04", fullName: "Андрій Мельник", phone: "050 555-01-04" },
    { id: "В-05", fullName: "Софія Мороз", phone: "050 555-01-05" },
  ],
  cards: [
    { id: "ВИД-01", bookId: "К-01", visitorId: "В-01", borrowDate: "2026-10-12", returnDate: "2026-10-24" },
    { id: "ВИД-02", bookId: "К-02", visitorId: "В-02", borrowDate: "2026-10-18", returnDate: "2026-11-04" },
    { id: "ВИД-03", bookId: "К-01", visitorId: "В-01", borrowDate: "2026-11-01", returnDate: null },
    { id: "ВИД-04", bookId: "К-03", visitorId: "В-03", borrowDate: "2026-11-02", returnDate: "2026-11-14" },
    { id: "ВИД-05", bookId: "К-04", visitorId: "В-04", borrowDate: "2026-11-10", returnDate: null },
  ],
};

export function loadLibrary(): Library {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return seed;

  try {
    const data: Library = JSON.parse(saved);
    if (Array.isArray(data.books) && Array.isArray(data.visitors) && Array.isArray(data.cards)) return data;
  } catch {
    console.warn("Не вдалося прочитати дані бібліотеки.");
  }
  return seed;
}

export function saveLibrary(library: Library) {
  localStorage.setItem(storageKey, JSON.stringify(library));
}

export function today() {
  return new Date().toLocaleDateString("sv-SE");
}
