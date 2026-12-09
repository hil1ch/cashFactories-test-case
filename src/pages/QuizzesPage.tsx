import { useParams } from "react-router";
import { QuizList } from "../components/QuizList";
import { useQuizFactory } from "../hooks/useQuizFactory";
import { PageContainer } from "../components/PageContainer";
import { PageIntro } from "../components/PageIntro";
import { QuizSectionHeader } from "../components/QuizSectionHeader";

export function QuizzesPage() {
  const { quizId } = useParams();
  const { quizzes, averageScore, setAdaptive } = useQuizFactory();
  return (
    <PageContainer className="pb-5.5">
      <PageIntro
        title="Мои опросники"
        description="Редактируйте вопросы и управляйте готовностью."
        className="mb-9"
      />
      <section className="mt-7">
        <QuizSectionHeader
          averageScore={averageScore}
          quizCount={quizzes.length}
          description="Все опросники по темам в одном месте."
          onAdaptiveChange={setAdaptive}
        />
        <QuizList initialEditId={quizId} />
      </section>
    </PageContainer>
  );
}
