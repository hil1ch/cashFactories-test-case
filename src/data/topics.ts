export type Topic = {
  title: string;
  category: string;
  score: number;
  delta: string;
  image: string;
  sources: number;
  description: string;
};

export const topics: Topic[] = [
  {
    title: "Дюна: Часть вторая",
    category: "КИНО · ФАНТАСТИКА",
    score: 94,
    delta: "+18%",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85",
    sources: 5,
    description:
      "Пустынная сага снова в центре внимания: зрители обсуждают мир Арракиса, героев и масштаб экранизации.",
  },
  {
    title: "Опенгеймер",
    category: "КИНО · ИСТОРИЯ",
    score: 87,
    delta: "+9%",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=85",
    sources: 3,
    description:
      "История создания атомной бомбы — тема для викторины о науке, кино и людях проекта.",
  },
  {
    title: "Исследование космоса",
    category: "НАУКА · ТРЕНД",
    score: 81,
    delta: "+12%",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1000&q=85",
    sources: 5,
    description:
      "Новые миссии и открытия дают много проверяемых поводов для коротких игр.",
  },
];
