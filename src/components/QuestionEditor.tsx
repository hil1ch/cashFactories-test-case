import { sourceLinks } from '../data/sourceLinks'
import type { Quiz } from '../types/quiz'
import { useQuizFactory } from '../hooks/useQuizFactory'

export function QuestionEditor({ quiz }: { quiz: Quiz }) {
  const { updateQuestion, toggleReady } = useQuizFactory()
  return (
    <div className="question-editor">
      <div className="editor-explainer"><span>✦</span><div><b>Редактор вопросов</b><small>Изменения сохраняются автоматически. После правки статус публикации сбрасывается.</small></div></div>
      {quiz.questions.map((question, questionIndex) => (
        <div className="edit-question" key={question.id}>
          <div className="edit-question-head"><span>ВОПРОС 0{questionIndex + 1}</span><a href={sourceLinks[question.source].url} target="_blank" rel="noreferrer">Источник: {sourceLinks[question.source].name} ↗</a></div>
          <textarea aria-label={`Текст вопроса ${questionIndex + 1}`} value={question.prompt} onChange={(event) => updateQuestion(quiz.id, question.id, { prompt: event.target.value })} rows={2} />
          <div className="edit-options">
            {question.options.map((option, optionIndex) => (
              <label key={optionIndex}>
                <span className={question.answer === optionIndex ? 'correct-option' : ''}>{String.fromCharCode(65 + optionIndex)}</span>
                <input aria-label={`Вариант ${String.fromCharCode(65 + optionIndex)}`} value={option} onChange={(event) => updateQuestion(quiz.id, question.id, { options: question.options.map((current, currentIndex) => currentIndex === optionIndex ? event.target.value : current) })} />
                <input type="radio" name={`correct-${question.id}`} checked={question.answer === optionIndex} onChange={() => updateQuestion(quiz.id, question.id, { answer: optionIndex })} aria-label={`Правильный ответ: ${option}`} />
              </label>
            ))}
          </div>
        </div>
      ))}
      <div className="editor-footer"><span>✓ Сохранено на этом устройстве</span><button className={quiz.ready ? 'button-secondary' : 'button-primary'} onClick={() => toggleReady(quiz.id)}>{quiz.ready ? 'Снять с готовности' : '✓ Отметить готовым'}</button></div>
    </div>
  )
}
