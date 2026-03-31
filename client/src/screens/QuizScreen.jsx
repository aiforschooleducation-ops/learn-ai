import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { quizApi } from '../api/quiz.api.js';
import QuizPlayer from '../quiz/QuizPlayer.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function QuizScreen() {
  const { lessonId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    quizApi.getQuiz(lessonId)
      .then(setQuiz)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [lessonId]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div style={{ padding: 24, color: 'var(--color-error)' }}>{error}</div>;

  return (
    <ErrorBoundary>
      <QuizPlayer quiz={quiz} lessonId={lessonId} />
    </ErrorBoundary>
  );
}
