import { useNavigate } from 'react-router'
import { useQuizFactory } from '../hooks/useQuizFactory'

export function ResultCard() {
  const { runQuestions, answers, selectedQuiz, adaptive, difficulty, beginQuiz } = useQuizFactory()
  const navigate = useNavigate()
  const score = answers.reduce((total, answer, index) => total + (answer === runQuestions[index]?.answer ? 1 : 0), 0)

  const replay = () => {
    if (selectedQuiz) beginQuiz(selectedQuiz)
    navigate(`/play/${selectedQuiz?.id}`)
  }

  return (
    <section className="result-card">
      <div className="result-spark">✦</div><div className="eyebrow">ИГРА ЗАВЕРШЕНА</div>
      <h1>{score === runQuestions.length ? 'Безупречный раунд!' : score > 0 ? 'Хорошая работа!' : 'Разогрев окончен!'}</h1>
      <p>Вы ответили правильно на</p><div className="score-display">{score}<span> / {runQuestions.length}</span></div>
      <div className="score-bar"><span style={{ width: `${runQuestions.length ? score / runQuestions.length * 100 : 0}%` }} /></div>
      <div className="adapt-result"><span>✦</span><div><b>{adaptive ? `Следующая сложность: ${difficulty} / 3` : 'Адаптация выключена'}</b><small>{adaptive ? 'Уровень обновлён на основе ваших ответов.' : 'Включите адаптивный режим в редакторе.'}</small></div></div>
      <div className="result-actions"><button className="button-secondary" onClick={() => navigate('/')}>К редактору</button><button className="button-primary" onClick={replay}>Сыграть ещё раз <span>↻</span></button></div>
    </section>
  )
}
