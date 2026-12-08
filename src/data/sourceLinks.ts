export type SourceLink = { name: string; url: string; kind: string };

export const sourceLinks: Record<string, SourceLink> = {
  wb: {
    name: "Warner Bros. — официальный сайт",
    url: "https://www.dunemovie.com/",
    kind: "Официальный материал",
  },
  imdb: {
    name: "IMDb — Dune: Part Two",
    url: "https://www.imdb.com/title/tt15239678/",
    kind: "Карточка фильма",
  },
  wiki: {
    name: "Britannica — Dune",
    url: "https://www.britannica.com/topic/Dune-novel-by-Herbert",
    kind: "Справочная статья",
  },
  box: {
    name: "Box Office Mojo — Dune: Part Two",
    url: "https://www.boxofficemojo.com/title/tt15239678/",
    kind: "Кассовые данные",
  },
  unsplash: {
    name: "Unsplash — фотография пустыни",
    url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
    kind: "Источник изображения",
  },
};
