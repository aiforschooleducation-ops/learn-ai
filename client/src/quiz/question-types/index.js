/**
 * Question type registry — the ONLY file that imports concrete question components.
 * To add a new question type:
 *   1. Create a new component in this folder
 *   2. Add one import + one registerQuestionType() call here
 */
import { registerQuestionType } from '../registry.js';
import PlaceholderQuestion from './PlaceholderQuestion.jsx';
import ImageMcq from './ImageMcq.jsx';
import TrueFalse from './TrueFalse.jsx';

registerQuestionType('placeholder', PlaceholderQuestion);
registerQuestionType('multiple_choice', PlaceholderQuestion);
registerQuestionType('image_mcq', ImageMcq);
registerQuestionType('true_false', TrueFalse);
