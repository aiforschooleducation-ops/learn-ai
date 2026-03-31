/**
 * Screen type registry — the ONLY file that imports concrete screen components.
 * To add a new screen type:
 *   1. Create a new component in this folder
 *   2. Add one import + one registerScreenType() call here
 */
import { registerScreenType } from '../registry.js';
import PlaceholderScreen from './PlaceholderScreen.jsx';
import StorySlide from './StorySlide.jsx';
import TapReveal from './TapReveal.jsx';
import SortIt from './SortIt.jsx';
import AruChat from './AruChat.jsx';
import BeTheAI from './BeTheAI.jsx';

registerScreenType('placeholder', PlaceholderScreen);
registerScreenType('story_slide', StorySlide);
registerScreenType('tap_reveal', TapReveal);
registerScreenType('sort_it', SortIt);
registerScreenType('aru_chat', AruChat);
registerScreenType('be_the_ai', BeTheAI);
