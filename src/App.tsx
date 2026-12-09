import { RouterProvider } from 'react-router'
import { routes } from './router/routes'
import { QuizFactoryProvider } from './hooks/useQuizFactory'

export function App() {
  return (
    <QuizFactoryProvider>
      <RouterProvider router={routes} />
    </QuizFactoryProvider>
  )
}
