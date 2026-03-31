import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { lessonsApi } from '../api/lessons.api.js';
import LessonPlayer from '../player/LessonPlayer.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

export default function LessonPlayerScreen() {
  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    lessonsApi.getLesson(lessonId)
      .then(setLesson)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [lessonId]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div style={{ padding: 24, color: 'var(--color-error)' }}>{error}</div>;

  return (
    <ErrorBoundary>
      <LessonPlayer lesson={lesson} />
    </ErrorBoundary>
  );
}
