import Navbar from "../../_components/navbar";
import QuizProgressBar from "../../_components/quiz-progress-bar";

export default function HiraganaQuizPage() {
  return (
    <div className="flex flex-col">
      <Navbar
        quiz={{
          title: "Hiragana Quiz • Classic Mode (46 characters)",
          correct: 12,
          answered: 13,
          elapsedTime: "01:45",
          exitHref: "/hiragana",
        }}
      />
      <QuizProgressBar currentQuestion={14} totalQuestions={46} />
    </div>
  );
}
