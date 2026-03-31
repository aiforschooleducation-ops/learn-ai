import { getScreenComponent } from './registry.js';
import './screen-types/index.js'; // side-effect: populates registry

/**
 * Renders any screen by looking up its type in the registry.
 * Falls back to PlaceholderScreen for unknown types.
 * Completely decoupled from specific screen implementations.
 */
export default function ScreenRenderer({ screen, onComplete, lessonId }) {
  const Component = getScreenComponent(screen.type);
  return <Component content={screen.content} onComplete={onComplete} lessonId={lessonId} />;
}
