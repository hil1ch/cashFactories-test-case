import { useState } from 'react'
import { sourceLinks } from '../data/sourceLinks'
import type { Question } from '../types/question'
import { useQuizFactory } from '../hooks/useQuizFactory'

export function GameCard({ question, number, total }: { question: Question; number: number; total: number }) {
  const { selectedAnswer, selectAnswer, submitAnswer, difficulty, adaptive } = useQuizFactory()
  const [imageError, setImageError] = useState(false)
  const [imageAttempt, setImageAttempt] = useState(0)
  const source = sourceLinks[question.source]

  return (
    <section className="game-content">
      <div className="game-progress-row"><span>ВОПРОС {String(number).padStart(2, '0')} <i>/ {String(total).padStart(2, '0')}</i></span><span className="difficulty-chip">СЛОЖНОСТЬ {difficulty} / 3</span></div>
      <div className="progress-track"><span style={{ width: `${((number - 1) / total) * 100}%` }} /></div>
      <div className="game-card">
        <div className="question-kicker">{question.kind === 'image' ? '◉  УГАДАЙ ПО КАДРУ' : '✳  ВЫБЕРИ ОТВЕТ'}</div>
        <h1>{question.prompt}</h1>
        {question.kind === 'image' && (
          <div className="quiz-image-wrap">
            {!imageError
              ? <img key={imageAttempt} src={`${question.image}${imageAttempt ? `&retry=${imageAttempt}` : ''}`} alt="Иллюстрация к вопросу" onError={() => setImageError(true)} />
              : <div className="media-error"><span>!</span><b>Не удалось загрузить изображение</b><button onClick={() => { setImageError(false); setImageAttempt((attempt) => attempt + 1) }}>Повторить загрузку ↻</button></div>}
            <span className="image-caption">Иллюстрация · <a href={sourceLinks.unsplash.url} target="_blank" rel="noreferrer">точный файл изображения: Unsplash ↗</a></span>
          </div>
        )}
        <div className="answer-grid">
          {question.options.map((option, index) => (
            <button key={`${question.id}-${index}`} className={`answer-option ${selectedAnswer === index ? 'is-selected' : ''}`} onClick={() => selectAnswer(index)}>
              <span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}<span className="answer-check">{selectedAnswer === index ? '✓' : ''}</span>
            </button>
          ))}
        </div>
        <div className="game-card-footer"><span>Вопрос основан на <a href={source.url} target="_blank" rel="noreferrer">{source.name} ↗</a></span><button className="button-primary" disabled={selectedAnswer === null} onClick={submitAnswer}>{number === total ? 'Завершить игру' : 'Следующий вопрос'} <span>→</span></button></div>
      </div>
      {adaptive && <p className="adaptation-note">✦ Адаптивный режим включён — уровень следующей игры изменится по результату</p>}
    </section>
  )
}
