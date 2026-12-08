export type Question = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  source: string;
  kind: "choice" | "image";
  image?: string;
  difficulty: number;
};
