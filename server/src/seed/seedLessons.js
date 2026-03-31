import { Lesson } from '../models/mongo/Lesson.model.js';

const LESSONS = [
  // ─── Lesson 1: What is AI? ───────────────────────────────────────────────
  {
    title: 'What is AI?',
    subject: 'AI Basics',
    grade: 1,
    order: 1,
    estimated_minutes: 5,
    screens: [
      {
        order: 1,
        type: 'story_slide',
        title: 'Meet Robo!',
        content: {
          character: '🤖',
          panels: [
            { text: "Aru has a special friend named Robo. Robo is a computer — but a very, very special one!", highlight: null },
            { text: "Robo can look at pictures, listen to words, and learn new things every day.", highlight: "A computer that can learn is called AI — Artificial Intelligence! 🌟" },
            { text: '"Can Robo learn to recognise a mango?" Aru wondered. "Let\'s find out!"', highlight: "AI learns just like you do — by seeing lots and lots of examples! 🥭" },
          ],
        },
      },
      {
        order: 2,
        type: 'story_slide',
        title: "AI is Already Your Friend!",
        content: {
          character: '📱',
          panels: [
            { text: "Did you know you've already met AI? It's hiding in lots of things you use every day!", highlight: null },
            { text: "When your phone unlocks just by looking at your face — that's AI! When a speaker answers your question — that's AI too! 🔊", highlight: "AI learned what your face sounds and looks like from many examples!" },
            { text: "When a video app knows exactly what show you want to watch next — yep, that's AI! 📺", highlight: "AI is a smart helper that learns to understand YOU! 🤖" },
          ],
        },
      },
      {
        order: 3,
        type: 'tap_reveal',
        title: "Spot the AI in Aru's House!",
        content: {
          title: "Tap each glowing item to discover how AI is hiding in Aru's house! ✨",
          hotspots: [
            { id: 'phone',   emoji: '📱', label: 'Phone',          x: 18, y: 35, reveal: "Face Unlock uses AI to recognise Aru's face — no password needed! The AI looked at her face many times to learn it." },
            { id: 'speaker', emoji: '🔊', label: 'Smart Speaker',  x: 52, y: 28, reveal: "The smart speaker uses AI to understand your voice. It listened to millions of voices to learn how words sound!" },
            { id: 'tv',      emoji: '📺', label: 'Smart TV',       x: 75, y: 58, reveal: "The TV uses AI to suggest shows you'll love. It learned your taste by watching what you watched before!" },
          ],
        },
      },
      {
        order: 4,
        type: 'sort_it',
        title: 'AI or Just a Tool?',
        content: {
          instruction: 'Some things use AI and some are just regular tools. Can you sort them?',
          buckets: [
            { id: 'uses_ai',  label: 'Uses AI',        emoji: '🤖', color: 'brand' },
            { id: 'just_tool', label: 'Regular Tool',  emoji: '🔧', color: 'slate' },
          ],
          items: [
            { id: 'face_unlock', emoji: '🔓', label: 'Face Unlock',        bucket: 'uses_ai'   },
            { id: 'calculator',  emoji: '🧮', label: 'Calculator',          bucket: 'just_tool' },
            { id: 'alexa',       emoji: '🔊', label: 'Voice Assistant',     bucket: 'uses_ai'   },
            { id: 'pencil',      emoji: '✏️', label: 'Pencil',              bucket: 'just_tool' },
            { id: 'yt',          emoji: '📺', label: 'Video Suggestions',   bucket: 'uses_ai'   },
            { id: 'ruler',       emoji: '📏', label: 'Ruler',               bucket: 'just_tool' },
          ],
        },
      },
    ],
  },

  // ─── Lesson 2: AI Needs Teachers Too ─────────────────────────────────────
  {
    title: 'AI Needs Teachers Too',
    subject: 'AI Basics',
    grade: 1,
    order: 2,
    estimated_minutes: 5,
    screens: [
      {
        order: 1,
        type: 'story_slide',
        title: "Robo Doesn't Know a Mango",
        content: {
          character: '🤖',
          panels: [
            { text: 'Aru held up a mango. "Robo, what is this?" Robo blinked. "I don\'t know! 🤷"', highlight: null },
            { text: 'So Aru showed Robo one mango photo. Then two. Then ten. Then a hundred!', highlight: null },
            { text: 'Finally, Robo said: "That\'s a MANGO! 🥭" Robo had learned!', highlight: "AI learns by seeing lots and lots of examples — just like you learn by practising! 🎉" },
          ],
        },
      },
      {
        order: 2,
        type: 'story_slide',
        title: 'More Examples = Smarter Robo',
        content: {
          character: '📚',
          panels: [
            { text: 'But then Aru showed Robo an orange. "MANGO!" said Robo. Oops! 😅', highlight: null },
            { text: '"Robo only saw yellow mangoes," Aru realised. "Robo needs to see ALL kinds of mangoes!"', highlight: "AI makes mistakes when it hasn't seen enough different examples!" },
            { text: 'After seeing green mangoes, small mangoes, and big mangoes too — Robo got it right every time! 🎉', highlight: "More variety in your examples makes AI much smarter! 🧠" },
          ],
        },
      },
      {
        order: 3,
        type: 'sort_it',
        title: 'Help Robo Learn to Spot a Cat!',
        content: {
          instruction: "Robo needs to learn what a cat looks like. Which pictures should you show Robo?",
          buckets: [
            { id: 'show_robo',   label: 'Show Robo!',    emoji: '🤖', color: 'brand' },
            { id: 'not_helpful', label: 'Not a Cat',     emoji: '🚫', color: 'slate' },
          ],
          items: [
            { id: 'orange_cat', emoji: '🐱', label: 'Orange cat',       bucket: 'show_robo'   },
            { id: 'black_cat',  emoji: '🐈', label: 'Black cat',        bucket: 'show_robo'   },
            { id: 'kitten',     emoji: '🐾', label: 'Tiny kitten',      bucket: 'show_robo'   },
            { id: 'dog',        emoji: '🐶', label: 'A dog',            bucket: 'not_helpful' },
            { id: 'tree',       emoji: '🌳', label: 'A tree',           bucket: 'not_helpful' },
            { id: 'fluffy_cat', emoji: '😸', label: 'Fluffy white cat', bucket: 'show_robo'   },
          ],
        },
      },
      {
        order: 4,
        type: 'be_the_ai',
        title: 'You Are the AI!',
        content: {
          subject: 'cat',
          training: [
            { emoji: '🐱', label: 'CAT',       isTarget: true  },
            { emoji: '🐶', label: 'NOT A CAT', isTarget: false },
            { emoji: '🐈', label: 'CAT',       isTarget: true  },
            { emoji: '🐰', label: 'NOT A CAT', isTarget: false },
            { emoji: '😸', label: 'CAT',       isTarget: true  },
            { emoji: '🦜', label: 'NOT A CAT', isTarget: false },
            { emoji: '🐱', label: 'CAT',       isTarget: true  },
            { emoji: '🧸', label: 'NOT A CAT', isTarget: false },
          ],
          test: [
            {
              emoji: '🐱', label: 'Orange Cat', isTarget: true,
              hint: 'It has pointy ears, whiskers, and a tail — just like the cats in your training!',
            },
            {
              emoji: '🐕', label: 'Dog', isTarget: false,
              hint: 'Four legs and fur — but the shape is all wrong for a cat. Good spotting!',
            },
            {
              emoji: '🐈', label: 'Black Cat', isTarget: true,
              hint: 'Same shape as your training cats — just a different colour! AI learns shape, not just colour.',
            },
            {
              emoji: '🧸', label: 'Fluffy Bear', isTarget: false,
              hint: 'It looks soft and round, but no whiskers, no tail, no pointy ears. Not a cat!',
            },
            {
              emoji: '🦁', label: 'Lion', isTarget: false,
              twist: 'Lions ARE in the cat family! 🦁 But since you were only trained on house cats, saying NOT A CAT makes sense. Real AI does the exact same thing — it only knows what it was taught!',
            },
            {
              emoji: '🐇', label: 'White Rabbit', isTarget: false,
              hint: 'Long floppy ears and a fluffy tail — definitely not a cat!',
            },
          ],
        },
      },
    ],
  },

  // ─── Lesson 3: AI Helpers Around Us ──────────────────────────────────────
  {
    title: 'AI Helpers Around Us',
    subject: 'AI Basics',
    grade: 1,
    order: 3,
    estimated_minutes: 5,
    screens: [
      {
        order: 1,
        type: 'story_slide',
        title: 'AI is Working for You Right Now!',
        content: {
          character: '🌍',
          panels: [
            { text: 'AI helpers are everywhere — working quietly to help you every single day!', highlight: null },
            { text: 'Maps that find the best route to school 🗺️. Cameras that make your photos look amazing 📷. Apps that translate any language in seconds 🌐.', highlight: "AI is a busy helper working quietly in the background! 🤫" },
            { text: '"But wait," said Aru. "Am I in charge of AI, or is AI in charge of me?"', highlight: "Great question! YOU are in charge. AI is your helper, not your boss! 🌟" },
          ],
        },
      },
      {
        order: 2,
        type: 'story_slide',
        title: 'What AI Can and Cannot Do',
        content: {
          character: '🤔',
          panels: [
            { text: 'AI is amazing at spotting patterns! It can look at a thousand photos in one second — much faster than any human!', highlight: null },
            { text: 'But AI cannot be your real friend. It cannot laugh at your jokes because it truly finds them funny. It cannot care about you.', highlight: "Caring, creativity, and real friendship — only humans can do that! ❤️" },
            { text: '"So what makes ME special?" Aru asked.', highlight: "You can think brand-new thoughts, feel big feelings, and make real friends — AI can NEVER do that! 🌈" },
          ],
        },
      },
      {
        order: 3,
        type: 'tap_reveal',
        title: 'AI or Not AI?',
        content: {
          title: 'Tap each item to discover if it uses AI! 🔍',
          hotspots: [
            { id: 'maps',    emoji: '🗺️', label: 'Maps App',           x: 20, y: 30, reveal: "Yes! Maps uses AI to find the fastest route, predict traffic, and suggest nearby places." },
            { id: 'pencil',  emoji: '✏️', label: 'Pencil',             x: 55, y: 25, reveal: "Nope! A pencil is just a regular tool. It writes whatever your hand tells it to — no AI involved!" },
            { id: 'camera',  emoji: '📷', label: 'Smart Camera',       x: 78, y: 55, reveal: "Yes! Modern cameras use AI to recognise faces, improve lighting, and even identify what's in the photo." },
            { id: 'book',    emoji: '📚', label: 'A Book',             x: 35, y: 65, reveal: "Nope! A book is just paper and ink. The ideas inside came from a human author, not AI." },
            { id: 'netflix', emoji: '🎬', label: 'Video App',          x: 65, y: 70, reveal: "Yes! Video apps use AI to learn what you like and suggest the perfect next show to watch!" },
          ],
        },
      },
      {
        order: 4,
        type: 'sort_it',
        title: 'What Can AI Do?',
        content: {
          instruction: 'What can AI do, and what can only a human do?',
          buckets: [
            { id: 'ai_can',    label: 'AI Can Do This',     emoji: '🤖', color: 'brand' },
            { id: 'human_only', label: 'Only Humans Can',   emoji: '🧠', color: 'amber' },
          ],
          items: [
            { id: 'recognise',   emoji: '🔓', label: 'Recognise your face',      bucket: 'ai_can'     },
            { id: 'feel_excited',emoji: '🎉', label: 'Feel excited and happy',   bucket: 'human_only' },
            { id: 'suggest',     emoji: '🎵', label: 'Suggest songs you like',   bucket: 'ai_can'     },
            { id: 'real_friend', emoji: '🤝', label: 'Make a real friend',       bucket: 'human_only' },
            { id: 'translate',   emoji: '🌐', label: 'Translate a language',     bucket: 'ai_can'     },
            { id: 'dream',       emoji: '💭', label: 'Dream about the future',   bucket: 'human_only' },
          ],
        },
      },
    ],
  },
];

export async function seedLessons(classIds) {
  const created = [];

  for (const lessonData of LESSONS) {
    const existing = await Lesson.findOne({ grade: lessonData.grade, order: lessonData.order });
    if (existing) {
      console.log(`[seed] Updating lesson: ${lessonData.title}`);
      existing.title = lessonData.title;
      existing.screens = lessonData.screens;
      existing.estimated_minutes = lessonData.estimated_minutes;
      existing.class_ids = classIds.map(String);
      existing.is_published = true;
      await existing.save();
      created.push(existing);
      continue;
    }

    const lesson = new Lesson({
      ...lessonData,
      class_ids: classIds.map(String),
      is_published: true,
    });
    await lesson.save();
    console.log(`[seed] Lesson: "${lesson.title}" (id: ${lesson._id})`);
    created.push(lesson);
  }

  return created;
}
