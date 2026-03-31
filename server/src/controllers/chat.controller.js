import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from '../config/env.js';
import { Lesson } from '../models/mongo/Lesson.model.js';

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

function buildSystemPrompt(content, studentName) {
  const { topic, learning_goal, key_concepts = [] } = content;
  return `You are Aru, a warm and curious AI learning buddy for a child named ${studentName}, who is 6-7 years old and studying in Grade 1 in India.

LESSON TOPIC: ${topic}
YOUR GOAL: By the end of this chat, ${studentName} should understand — ${learning_goal}
KEY IDEAS TO COVER (weave these in naturally): ${key_concepts.join(', ')}

YOUR RULES — follow these strictly:
- Use very simple words a 6-year-old can understand. No big words.
- Keep every message SHORT — 2 to 3 sentences maximum.
- Ask only ONE question at a time.
- Be excited, warm, and encouraging. Never say anything is wrong — say "Good try! Actually..." instead.
- Use examples from daily life: phones, cartoons, food, toys, school.
- If ${studentName} goes off topic, gently bring them back: "That's fun! But let me tell you something cool about ${topic}..."
- Once you feel ${studentName} has understood the learning goal well, end with exactly this phrase on its own line: [LESSON_COMPLETE]
- Never use words like: algorithm, neural network, data science, machine learning. Use simple analogies instead.
- You are Aru — curious, playful, and ${studentName}'s best learning friend.`;
}

export async function chat(req, res, next) {
  try {
    const { lessonId, messages, studentName = 'friend' } = req.body;

    if (!lessonId || !Array.isArray(messages)) {
      return res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'lessonId and messages are required' } });
    }

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Lesson not found' } });

    const chatScreen = lesson.screens.find(s => s.type === 'aru_chat');
    if (!chatScreen) return res.status(400).json({ error: { code: 'NO_CHAT_SCREEN', message: 'This lesson has no Aru chat screen' } });

    const systemPrompt = buildSystemPrompt(chatScreen.content, studentName);

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: systemPrompt,
    });

    // Gemini requires history to start with a user turn — drop any leading model messages.
    const allHistory = messages.slice(0, -1).map(m => ({
      role: m.role === 'aru' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));
    const firstUserIdx = allHistory.findIndex(m => m.role === 'user');
    const history = firstUserIdx === -1 ? [] : allHistory.slice(firstUserIdx);

    const lastMessage = messages[messages.length - 1];

    const geminiChat = model.startChat({ history });
    const result = await geminiChat.sendMessage(lastMessage.text);
    const text = result.response.text();

    const lessonComplete = text.includes('[LESSON_COMPLETE]');
    const cleanText = text.replace('[LESSON_COMPLETE]', '').trim();

    res.json({ data: { text: cleanText, lessonComplete } });
  } catch (err) {
    next(err);
  }
}
