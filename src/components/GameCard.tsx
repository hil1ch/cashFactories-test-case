import { useState } from "react";
import { sourceLinks } from "../data/sourceLinks";
import type { Question } from "../types/question";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { UITag } from "./ui/UITag";
import { UIButton } from "./ui/UIButton";
import { Link } from "react-router";

export function GameCard({
  question,
  number,
  total,
}: {
  question: Question;
  number: number;
  total: number;
}) {
  const { selectedAnswer, selectAnswer, submitAnswer, difficulty } =
    useQuizFactory();
  const [imageError, setImageError] = useState(false);
  const [imageAttempt, setImageAttempt] = useState(0);
  const source = sourceLinks[question.source];

  return (
    <section className="mx-auto mt-14 w-[min(660px,100%)]">
      <div className="flex justify-between text-xs">
        <span>
          ВОПРОС {String(number).padStart(2, "0")}{" "}
          <i>/ {String(total).padStart(2, "0")}</i>
        </span>
        <UITag variant="filled" color="blue">
          СЛОЖНОСТЬ {difficulty} / 3
        </UITag>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded bg-[#e7e6de]">
        <span
          className="block h-full bg-blue-400"
          style={{ width: `${((number - 1) / total) * 100}%` }}
        />
      </div>
      <div className="mt-4 rounded-[10px] border border-[#e8e7df] bg-white px-8 pb-5 pt-8">
        <div className="text-[10px] text-gray-500">
          {question.kind === "image" ? "◉  УГАДАЙ ПО КАДРУ" : "✳  ВЫБЕРИ ОТВЕТ"}
        </div>
        <h1 className="mb-5 mt-3 text-xl">
          {question.prompt}
        </h1>
        {question.kind === "image" && (
          <div className="relative 4">
            {!imageError ? (
              <img
                className="h-55 w-full rounded-[7px] object-cover"
                key={imageAttempt}
                src={`${question.image}${imageAttempt ? `&retry=${imageAttempt}` : ""}`}
                alt="Иллюстрация к вопросу"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex h-36 flex-col items-center justify-center gap-2 rounded-[7px] border border-dashed border-gray-200 bg-white">
                <span>!</span>
                <b>Не удалось загрузить изображение</b>
                <UIButton
                  onClick={() => {
                    setImageError(false);
                    setImageAttempt((attempt) => attempt + 1);
                  }}
                  size="medium"
                >
                  Повторить загрузку ↻
                </UIButton>
              </div>
            )}
            <span className="mt-1 block text-[7px] text-[#a1a197]">
              Иллюстрация ·{" "}
              <Link
                to={sourceLinks.unsplash.url}
                target="_blank"
                rel="noreferrer"
              >
                точный файл изображения: Unsplash ↗
              </Link>
            </span>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2 max-[720px]:grid-cols-1">
          {question.options.map((option, index) => (
            <button
              key={`${question.id}-${index}`}
              className={`flex min-h-12 items-center gap-2 rounded-md border p-3 text-left text-[10px] ${selectedAnswer === index ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-white"}`}
              onClick={() => selectAnswer(index)}
            >
              <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-blue-100 text-[10px]">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
              <span className="ml-auto">
                {selectedAnswer === index ? "✓" : ""}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#efefea] pt-4 max-[720px]:flex-col max-[720px]:items-start">
          <span className="text-[10px] text-gray-400">
            Вопрос основан на{" "}
            <Link
              className="text-[#74894e] no-underline"
              to={source.url}
              target="_blank"
              rel="noreferrer"
            >
              {source.name} ↗
            </Link>
          </span>
          <UIButton
            disabled={selectedAnswer === null}
            onClick={submitAnswer}
            size="medium"
          >
            {number === total ? "Завершить игру" : "Следующий вопрос"}{" "}
            <span>→</span>
          </UIButton>
        </div>
      </div>
    </section>
  );
}
