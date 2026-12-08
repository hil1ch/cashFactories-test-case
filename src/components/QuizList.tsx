import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useQuizFactory } from '../hooks/useQuizFactory'
import { QuestionEditor } from './QuestionEditor'

export function QuizList({ initialEditId }: { initialEditId?: string }) {
  const { quizzes, results, beginQuiz, toggleReady } = useQuizFactory()
  const [editId, setEditId] = useState<string | null>(initialEditId ?? null)
  const navigate = useNavigate()

  const playQuiz = (quizId: string) => {
    const quiz = quizzes.find((item) => item.id === quizId)
    if (!quiz) return
    beginQuiz(quiz)
    navigate(`/play/${quizId}`)
  }

  return (
    <div className="quiz-list">
      {quizzes.map((quiz, index) => {
        const quizRuns = results.filter((result) => result.quizId === quiz.id)
        return (
          <article className={`quiz-row ${editId === quiz.id ? 'quiz-row-expanded' : ''}`} key={quiz.id}>
            <div className={`quiz-icon icon-${quiz.color}`}>{quiz.icon}</div>
            <div className="quiz-main">
              <div className="quiz-title-line"><h3>{quiz.title}</h3><span className={`status ${quiz.ready ? 'status-ready' : 'status-draft'}`}><i />{quiz.ready ? 'Готов к публикации' : 'Черновик'}</span></div>
              <p>{quiz.subtitle} <span>·</span> {quiz.questions.length} вопроса <span>·</span> {quiz.questions.some((question) => question.kind === 'image') ? 'текст + медиа' : 'выбор ответа'}</p>
              <div className="quiz-meta"><span>НАБОР 0{index + 1}</span><span>·</span><span>{quizRuns.length ? `сыграно ${quizRuns.length} раз` : 'ещё не проходили'}</span></div>
            </div>
            <div className="quiz-row-actions">
              <button className="edit-button" onClick={() => setEditId(editId === quiz.id ? null : quiz.id)}>{editId === quiz.id ? 'Закрыть редактор' : '✎ Редактировать'}</button>
              <button className="play-button" onClick={() => playQuiz(quiz.id)}>Играть <span>→</span></button>
              <button className="more-button" title={quiz.ready ? 'Снять с готовности к публикации' : 'Отметить готовым к публикации'} aria-label={quiz.ready ? 'Снять с готовности к публикации' : 'Отметить готовым к публикации'} onClick={() => toggleReady(quiz.id)}>···</button>
            </div>
            {editId === quiz.id && <QuestionEditor quiz={quiz} />}
          </article>
        )
      })}
    </div>
  )
}
