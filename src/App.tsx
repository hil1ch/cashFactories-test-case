import { RouterProvider } from 'react-router'
import { routes } from './router/routes'
import { QuizFactoryProvider } from './hooks/useQuizFactory'
import './style/App.css'

export function App() {
  return (
    <QuizFactoryProvider>
      <RouterProvider router={routes} />
    </QuizFactoryProvider>
  )
}
