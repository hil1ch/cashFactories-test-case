/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { seedQuizzes } from "../data/seedQuizzes";
import { sourceLinks } from "../data/sourceLinks";
import type { GenerationState, Quiz, QuizResult } from "../types/quiz";
import type { Question } from "../types/question";
import { readStorage, writeStorage } from "../utils/storage";

type QuizFactoryContextValue = {
  quizzes: Quiz[];
  results: QuizResult[];
  activeTopic: number;
  setActiveTopic: (index: number) => void;
  activeQuizId: string | null;
  runQuestions: Question[];
  playIndex: number;
  selectedAnswer: number | null;
  answers: number[];
  finished: boolean;
  generation: GenerationState;
  adaptive: boolean;
  difficulty: number;
  editorProgress: number;
  averageScore: number;
  selectedQuiz: Quiz | undefined;
  setAdaptive: (enabled: boolean) => void;
  setGeneration: (state: GenerationState) => void;
  retryGeneration: () => void;
  beginQuiz: (quiz: Quiz) => void;
  selectAnswer: (index: number) => void;
  submitAnswer: () => void;
  resetRun: () => void;
  updateQuestion: (
    quizId: string,
    questionId: string,
    patch: Partial<Question>,
  ) => void;
  toggleReady: (quizId: string) => void;
};

const QuizFactoryContext = createContext<QuizFactoryContextValue | null>(null);

function loadQuizzes(): Quiz[] {
  const savedQuizzes = readStorage("quizfactory-quizzes", seedQuizzes);
  const savedById = new Map(savedQuizzes.map((quiz) => [quiz.id, quiz]));
  const seedIds = new Set(seedQuizzes.map((quiz) => quiz.id));

  return [
    ...seedQuizzes.map((quiz) => ({
      ...quiz,
      ...savedById.get(quiz.id),
    })),
    ...savedQuizzes.filter((quiz) => !seedIds.has(quiz.id)),
  ];
}

export function QuizFactoryProvider({ children }: { children: ReactNode }) {
  const [quizzes, setQuizzes] = useState<Quiz[]>(loadQuizzes);
  const [results, setResults] = useState<QuizResult[]>(() =>
    readStorage("quizfactory-results", []),
  );
  const [activeTopic, setActiveTopic] = useState(0);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [runQuestions, setRunQuestions] = useState<Question[]>([]);
  const [playIndex, setPlayIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [generation, setGeneration] = useState<GenerationState>("idle");
  const [adaptive, setAdaptive] = useState(() =>
    readStorage("quizfactory-adaptive", true),
  );
  const [difficulty, setDifficulty] = useState(() =>
    readStorage("quizfactory-difficulty", 1),
  );

  useEffect(() => writeStorage("quizfactory-quizzes", quizzes), [quizzes]);
  useEffect(() => writeStorage("quizfactory-results", results), [results]);
  useEffect(() => writeStorage("quizfactory-adaptive", adaptive), [adaptive]);
  useEffect(
    () => writeStorage("quizfactory-difficulty", difficulty),
    [difficulty],
  );

  const selectedQuiz = quizzes.find((quiz) => quiz.id === activeQuizId);
  const editorProgress = useMemo(
    () =>
      Math.round(
        (quizzes.filter((quiz) => quiz.ready).length / quizzes.length) * 100,
      ),
    [quizzes],
  );
  const averageScore = useMemo(() => {
    if (!results.length) return 0;
    return Math.round(
      (results.reduce((sum, item) => sum + item.score / item.total, 0) /
        results.length) *
        100,
    );
  }, [results]);

  const retryGeneration = () => {
    setGeneration("loading");
    window.setTimeout(() => {
      try {
        const generated = seedQuizzes.map((quiz) => ({
          ...quiz,
          questions: quiz.questions.map((question) => {
            const source = sourceLinks[question.source];
            if (!source)
              throw new Error(`Unknown source: ${question.source}`);
            if (source.topicId !== quiz.topicId)
              throw new Error(
                `Source ${question.source} does not match topic ${quiz.topicId}`,
              );
            return question;
          }),
        }));
        if (generated.length !== seedQuizzes.length)
          throw new Error(`Expected ${seedQuizzes.length} quiz packs`);
        setQuizzes((existing) =>
          generated.map((draft) => {
            const previous = existing.find((quiz) => quiz.id === draft.id);
            return previous
              ? {
                  ...draft,
                  ready: previous.ready,
                  questions: draft.questions.map(
                    (question) =>
                      previous.questions.find(
                        (item) => item.id === question.id,
                      ) ?? question,
                  ),
                }
              : draft;
          }),
        );
        setGeneration("success");
      } catch {
        setGeneration("error");
      }
    }, 850);
  };

  const beginQuiz = (quiz: Quiz) => {
    const ordered = [...quiz.questions];
    if (adaptive)
      ordered.sort(
        (first, second) =>
          Math.abs(first.difficulty - difficulty) -
          Math.abs(second.difficulty - difficulty),
      );
    setRunQuestions(ordered);
    setActiveQuizId(quiz.id);
    setPlayIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setFinished(false);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null || !selectedQuiz) return;
    const nextAnswers = [...answers, selectedAnswer];
    setAnswers(nextAnswers);
    if (playIndex + 1 >= runQuestions.length) {
      const score = nextAnswers.reduce(
        (total, answer, index) =>
          total + (answer === runQuestions[index].answer ? 1 : 0),
        0,
      );
      setResults((previous) => [
        {
          quizId: selectedQuiz.id,
          score,
          total: runQuestions.length,
          date: new Date().toISOString(),
        },
        ...previous,
      ]);
      if (adaptive)
        setDifficulty((previous) =>
          Math.max(
            1,
            Math.min(
              3,
              score === runQuestions.length
                ? previous + 1
                : score === 0
                  ? previous - 1
                  : previous,
            ),
          ),
        );
      setFinished(true);
    } else {
      setPlayIndex((index) => index + 1);
      setSelectedAnswer(null);
    }
  };

  const resetRun = () => {
    setActiveQuizId(null);
    setRunQuestions([]);
    setPlayIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setFinished(false);
  };

  const updateQuestion = (
    quizId: string,
    questionId: string,
    patch: Partial<Question>,
  ) => {
    setQuizzes((items) =>
      items.map((quiz) =>
        quiz.id === quizId
          ? {
              ...quiz,
              ready: false,
              questions: quiz.questions.map((question) =>
                question.id === questionId
                  ? { ...question, ...patch }
                  : question,
              ),
            }
          : quiz,
      ),
    );
  };

  const toggleReady = (quizId: string) =>
    setQuizzes((items) =>
      items.map((quiz) =>
        quiz.id === quizId ? { ...quiz, ready: !quiz.ready } : quiz,
      ),
    );

  return (
    <QuizFactoryContext.Provider
      value={{
        quizzes,
        results,
        activeTopic,
        setActiveTopic,
        activeQuizId,
        runQuestions,
        playIndex,
        selectedAnswer,
        answers,
        finished,
        generation,
        adaptive,
        difficulty,
        editorProgress,
        averageScore,
        selectedQuiz,
        setAdaptive,
        setGeneration,
        retryGeneration,
        beginQuiz,
        selectAnswer: setSelectedAnswer,
        submitAnswer,
        resetRun,
        updateQuestion,
        toggleReady,
      }}
    >
      {children}
    </QuizFactoryContext.Provider>
  );
}

export function useQuizFactory() {
  const context = useContext(QuizFactoryContext);
  if (!context)
    throw new Error("useQuizFactory must be used inside QuizFactoryProvider");
  return context;
}
