import { getQuestionComponent } from './registry.js';
import './question-types/index.js';

export default function QuestionRenderer({ question, selectedId, onAnswer, onNext, hasAnswered, isLast, submitting, error }) {
  const Component = getQuestionComponent(question.type);
  return <Component question={question} selectedId={selectedId} onAnswer={onAnswer} onNext={onNext} hasAnswered={hasAnswered} isLast={isLast} submitting={submitting} error={error} />;
}
