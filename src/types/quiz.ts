import type { Question } from "./question";
import type { TopicId } from "./topic";

export type Quiz = {
  id: string;
  topicId: TopicId;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  questions: Question[];
  ready: boolean;
};

export type QuizResult = {
  quizId: string;
  score: number;
  total: number;
  date: string;
};

export type GenerationState = "idle" | "loading" | "error" | "success";
