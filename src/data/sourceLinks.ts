import type { TopicId } from "../types/topic";

export type SourceLink = {
  name: string;
  url: string;
  kind: string;
  topicId: TopicId;
};

export const sourceLinks: Record<string, SourceLink> = {
  wb: {
    name: "Warner Bros. — официальный сайт",
    url: "https://www.dunemovie.com/",
    kind: "Официальный материал",
    topicId: "dune",
  },
  imdb: {
    name: "IMDb — Dune: Part Two",
    url: "https://www.imdb.com/title/tt15239678/",
    kind: "Карточка фильма",
    topicId: "dune",
  },
  wiki: {
    name: "Britannica — Dune",
    url: "https://www.britannica.com/topic/Dune-novel-by-Herbert",
    kind: "Справочная статья",
    topicId: "dune",
  },
  box: {
    name: "Box Office Mojo — Dune: Part Two",
    url: "https://www.boxofficemojo.com/title/tt15239678/",
    kind: "Кассовые данные",
    topicId: "dune",
  },
  unsplash: {
    name: "Unsplash — фотография пустыни",
    url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
    kind: "Источник изображения",
    topicId: "dune",
  },
  oppenheimerImdb: {
    name: "IMDb — Oppenheimer",
    url: "https://www.imdb.com/title/tt15398776/",
    kind: "Карточка фильма",
    topicId: "oppenheimer",
  },
  oppenheimerBritannica: {
    name: "Britannica — J. Robert Oppenheimer",
    url: "https://www.britannica.com/biography/J-Robert-Oppenheimer",
    kind: "Биографическая статья",
    topicId: "oppenheimer",
  },
  oppenheimerAhf: {
    name: "Atomic Heritage Foundation — J. Robert Oppenheimer",
    url: "https://ahf.nuclearmuseum.org/ahf/profile/j-robert-oppenheimer/",
    kind: "Историческая справка",
    topicId: "oppenheimer",
  },
  spaceArtemis: {
    name: "NASA — программа Artemis",
    url: "https://www.nasa.gov/humans-in-space/artemis/",
    kind: "Материал NASA",
    topicId: "space",
  },
  spaceIss: {
    name: "NASA — Международная космическая станция",
    url: "https://www.nasa.gov/international-space-station/",
    kind: "Материал NASA",
    topicId: "space",
  },
  spaceWebb: {
    name: "NASA — телескоп James Webb",
    url: "https://science.nasa.gov/mission/webb/",
    kind: "Материал NASA",
    topicId: "space",
  },
};

export function getSourcesForTopic(topicId: TopicId) {
  return Object.entries(sourceLinks).filter(
    ([, source]) => source.topicId === topicId,
  );
}
