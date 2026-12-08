import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useQuizFactory } from '../hooks/useQuizFactory'
import { GameCard } from '../components/GameCard'

export function PlayerPage() {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const { quizzes, activeQuizId, beginQuiz, runQuestions, playIndex, finished, resetRun } = useQuizFactory()
  const quiz = quizzes.find((item) => item.id === quizId)

  useEffect(() => {
    if (quiz && activeQuizId !== quizId) beginQuiz(quiz)
  }, [quiz, activeQuizId, quizId, beginQuiz])

  useEffect(() => {
    if (finished) navigate(`/play/${quizId}/result`, { replace: true })
  }, [finished, navigate, quizId])

  if (!quiz) return <main className="game-screen"><section className="result-card"><h1>Опросник не найден</h1><button className="button-secondary" onClick={() => navigate('/')}>К редактору</button></section></main>
  const question = runQuestions[playIndex]
  if (!question) return null

  return (
    <main className="game-screen">
      <header className="game-topbar"><button className="wordmark" onClick={() => { resetRun(); navigate('/') }}><span className="brand-mark">✳</span> quiz<span>foundry</span></button><div className="game-title">{quiz.title}<span> · {quiz.subtitle}</span></div><button className="icon-button close-game" aria-label="Выйти из викторины" onClick={() => { resetRun(); navigate('/') }}>×</button></header>
      <GameCard question={question} number={playIndex + 1} total={runQuestions.length} />
    </main>
  )
}
