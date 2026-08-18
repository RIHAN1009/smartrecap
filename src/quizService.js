import { questions as fallbackQuestions } from './data.js';

const AI_API_BASE_URL = import.meta.env.VITE_AI_API_BASE_URL;
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY;

async function requestAiQuiz(materialName) {
  if (!AI_API_BASE_URL || !AI_API_KEY) throw new Error('AI quiz generation is not configured');
  const response = await fetch(`${AI_API_BASE_URL}/quiz`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${AI_API_KEY}` },
    body: JSON.stringify({ materialName }),
  });
  if (!response.ok) throw new Error(`AI quiz request failed with status ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.questions) || !data.questions.length) throw new Error('AI response did not include any questions');
  return { questions: data.questions, source: 'ai' };
}

// Tries the real AI-generated quiz first; falls back to the built-in question
// bank whenever no API key is configured or the request fails, so the app
// stays fully usable without an AI key and can be upgraded later with no
// changes needed anywhere that calls getQuiz().
export async function getQuiz(materialName) {
  try {
    return await requestAiQuiz(materialName);
  } catch (error) {
    console.warn('[quizService] Falling back to built-in quiz:', error.message);
    return { questions: fallbackQuestions, source: 'fallback' };
  }
}
