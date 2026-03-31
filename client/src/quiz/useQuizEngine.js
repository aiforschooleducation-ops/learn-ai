import { useState } from 'react';
import { quizApi } from '../api/quiz.api.js';

export function useQuizEngine(quiz) {
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function recordAnswer(questionId, chosenOptionId) {
    setAnswers(prev => ({ ...prev, [questionId]: chosenOptionId }));
  }

  async function submitQuiz() {
    setSubmitting(true);
    setError(null);
    try {
      const answerArray = quiz.questions.map(q => ({
        questionId: q.id,
        chosenOptionId: answers[q.id] || '',
      }));
      const result = await quizApi.submit(quiz.id, answerArray);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  }

  const allAnswered = quiz.questions.every(q => answers[q.id]);

  return { answers, recordAnswer, submitQuiz, submitting, error, allAnswered };
}
