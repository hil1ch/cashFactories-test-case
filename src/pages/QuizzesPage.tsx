import { useParams } from 'react-router'
import { QuizList } from '../components/QuizList'
import { useQuizFactory } from '../hooks/useQuizFactory'

export function QuizzesPage() {
  const { quizId } = useParams()
  const { averageScore, adaptive, setAdaptive } = useQuizFactory()
  return (
    <div className="content">
      <section className="welcome-row"><div><div className="eyebrow">БИБЛИОТЕКА НАБОРОВ</div><h1>Мои опросники <span>✦</span></h1><p>Редактируйте вопросы и управляйте готовностью.</p></div></section>
      <section className="quiz-section">
        <div className="section-heading"><div><div className="section-title-row"><h2>Опросники</h2><span className="quiz-total">5</span></div><p>Пять разных форматов — одна тема.</p></div><div className="quiz-heading-actions">{averageScore > 0 && <span className="player-metric">СРЕДНИЙ РЕЗУЛЬТАТ <b>{averageScore}%</b></span>}<label className="adaptive-toggle"><input type="checkbox" checked={adaptive} onChange={(event) => setAdaptive(event.target.checked)} /><span className="toggle-track" /><span>Адаптация</span></label></div></div>
        <QuizList initialEditId={quizId} />
      </section>
    </div>
  )
}
