import { Quiz } from '../models/mongo/Quiz.model.js';

const QUIZ_DATA = [
  // ─── Quiz 1: What is AI? ─────────────────────────────────────────────────
  {
    lessonOrder: 1,
    questions: [
      {
        order: 1,
        type: 'true_false',
        prompt: 'AI is a computer that can learn from examples.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'true',
        explanation: 'Yes! AI stands for Artificial Intelligence — it is a special computer that learns from examples, just like Robo learned to recognise a mango!',
      },
      {
        order: 2,
        type: 'image_mcq',
        prompt: 'Which of these uses AI?',
        options: [
          { id: 'a', emoji: '🔓', text: 'Face Unlock' },
          { id: 'b', emoji: '✏️', text: 'Pencil' },
          { id: 'c', emoji: '📏', text: 'Ruler' },
          { id: 'd', emoji: '🪑', text: 'Chair' },
        ],
        correct_option_id: 'a',
        explanation: 'Face Unlock uses AI to learn what your face looks like from many photos, then recognises you in an instant. The others are regular tools with no AI!',
      },
      {
        order: 3,
        type: 'true_false',
        prompt: 'A pencil uses AI to help you write.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'false',
        explanation: 'A pencil is a regular tool — it just writes wherever your hand moves it. There is no AI inside a pencil!',
      },
      {
        order: 4,
        type: 'image_mcq',
        prompt: 'What does a voice assistant like Alexa use to understand you?',
        options: [
          { id: 'a', emoji: '🤖', text: 'AI' },
          { id: 'b', emoji: '🧲', text: 'A magnet' },
          { id: 'c', emoji: '🌧️', text: 'Rain' },
          { id: 'd', emoji: '🎨', text: 'Paint' },
        ],
        correct_option_id: 'a',
        explanation: 'Voice assistants use AI! They listened to millions of voices to learn how words sound, so they can understand what you say.',
      },
      {
        order: 5,
        type: 'true_false',
        prompt: 'AI can be found in phones, TVs, and smart speakers.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'true',
        explanation: 'Yes! AI is hiding in lots of everyday gadgets — your phone\'s face unlock, your TV\'s video suggestions, and your smart speaker\'s voice understanding all use AI!',
      },
    ],
  },

  // ─── Quiz 2: AI Needs Teachers Too ───────────────────────────────────────
  {
    lessonOrder: 2,
    questions: [
      {
        order: 1,
        type: 'true_false',
        prompt: 'AI learns from examples, just like you learn from practice.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'true',
        explanation: 'Exactly right! Just like you practise writing to get better at it, AI looks at many examples to get smarter. Robo learned about mangoes by seeing hundreds of mango photos!',
      },
      {
        order: 2,
        type: 'image_mcq',
        prompt: 'Robo only saw yellow mangoes. What might go wrong?',
        options: [
          { id: 'a', emoji: '🟡', text: 'Robo might call all yellow things mangoes' },
          { id: 'b', emoji: '✅', text: 'Robo will know every fruit perfectly' },
          { id: 'c', emoji: '🔇', text: 'Robo will stop talking' },
          { id: 'd', emoji: '💤', text: 'Robo will fall asleep' },
        ],
        correct_option_id: 'a',
        explanation: 'If Robo only saw yellow mangoes, it might think anything yellow is a mango — like a banana or a lemon! AI needs to see many different examples to avoid mistakes.',
      },
      {
        order: 3,
        type: 'true_false',
        prompt: 'One example is enough to teach AI everything it needs to know.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'false',
        explanation: 'AI needs LOTS of examples — not just one! The more varied examples it sees, the smarter it gets. One example would make it very confused!',
      },
      {
        order: 4,
        type: 'image_mcq',
        prompt: 'Which is a good example to help Robo learn about cats?',
        options: [
          { id: 'a', emoji: '🐱', text: 'A photo of a cat' },
          { id: 'b', emoji: '🌳', text: 'A photo of a tree' },
          { id: 'c', emoji: '🚗', text: 'A photo of a car' },
          { id: 'd', emoji: '🍎', text: 'A photo of an apple' },
        ],
        correct_option_id: 'a',
        explanation: 'To teach Robo about cats, you need to show it photos of actual cats! Trees, cars, and apples won\'t help Robo learn what a cat looks like.',
      },
      {
        order: 5,
        type: 'true_false',
        prompt: 'The more examples AI sees, the better it gets at learning.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'true',
        explanation: 'Yes! More examples always helps. Robo learned to spot any mango — orange, green, small, big — only after seeing hundreds of different ones!',
      },
    ],
  },

  // ─── Quiz 3: AI Helpers Around Us ────────────────────────────────────────
  {
    lessonOrder: 3,
    questions: [
      {
        order: 1,
        type: 'true_false',
        prompt: 'AI is a tool that you are in charge of.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'true',
        explanation: 'Yes! AI is your helper and tool — YOU decide how to use it. AI is not your boss. You are always in charge!',
      },
      {
        order: 2,
        type: 'image_mcq',
        prompt: 'Which of these can ONLY a human do?',
        options: [
          { id: 'a', emoji: '🤝', text: 'Make a real friend' },
          { id: 'b', emoji: '🔓', text: 'Recognise a face' },
          { id: 'c', emoji: '🌐', text: 'Translate a language' },
          { id: 'd', emoji: '🗺️', text: 'Find a route on a map' },
        ],
        correct_option_id: 'a',
        explanation: 'Only humans can make real friends — with true care, feelings, and trust. AI can recognise faces, translate languages, and find routes, but it cannot truly be your friend.',
      },
      {
        order: 3,
        type: 'true_false',
        prompt: 'AI can truly care about you just like a friend does.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'false',
        explanation: 'AI cannot feel or care. It can seem friendly, but it has no real feelings. Only humans — your family and friends — can truly care about you!',
      },
      {
        order: 4,
        type: 'image_mcq',
        prompt: 'Which of these uses AI to help you?',
        options: [
          { id: 'a', emoji: '🗺️', text: 'Maps finding the fastest route' },
          { id: 'b', emoji: '📚', text: 'A printed book' },
          { id: 'c', emoji: '✏️', text: 'A pencil' },
          { id: 'd', emoji: '🪑', text: 'A chair' },
        ],
        correct_option_id: 'a',
        explanation: 'Maps apps use AI to look at traffic, roads, and patterns to find the best route for you. Books, pencils, and chairs are regular objects with no AI!',
      },
      {
        order: 5,
        type: 'true_false',
        prompt: 'You can have new ideas and feelings that AI will never have.',
        options: [
          { id: 'true',  text: 'True',  emoji: '✅' },
          { id: 'false', text: 'False', emoji: '❌' },
        ],
        correct_option_id: 'true',
        explanation: 'Absolutely! You can imagine things that have never existed, feel emotions, and come up with brand new ideas. That is something AI can never truly do — you are amazing! 🌟',
      },
    ],
  },
];

export async function seedQuizzes(lessons) {
  for (const lesson of lessons) {
    const quizData = QUIZ_DATA.find(q => q.lessonOrder === lesson.order);
    if (!quizData) continue;

    const existing = await Quiz.findOne({ lesson_id: lesson._id });
    if (existing) {
      console.log(`[seed] Updating quiz for: ${lesson.title}`);
      existing.questions = quizData.questions;
      existing.title = `Quiz: ${lesson.title}`;
      await existing.save();
      continue;
    }

    const quiz = new Quiz({
      lesson_id: lesson._id,
      title: `Quiz: ${lesson.title}`,
      pass_score: 3,
      is_published: true,
      questions: quizData.questions,
    });
    await quiz.save();
    console.log(`[seed] Quiz: "Quiz: ${lesson.title}" (id: ${quiz._id})`);
  }
}
