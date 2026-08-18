export const TIME_LIMIT_SECONDS = 20;

export function correctIndices(question) {
  return question.type === 'multi' ? question.answer : [question.answer];
}

export function isAnswerCorrect(question, selected) {
  if (!selected.length) return false;
  if (question.type === 'multi') {
    const picked = [...selected].sort((a, b) => a - b);
    const expected = [...question.answer].sort((a, b) => a - b);
    return picked.length === expected.length && picked.every((value, i) => value === expected[i]);
  }
  return selected[0] === question.answer;
}

export function pointsForAnswer(correct, timeLeft, timeLimit = TIME_LIMIT_SECONDS) {
  if (!correct) return 0;
  return Math.round(500 + 500 * (Math.max(timeLeft, 0) / timeLimit));
}

export function streakMultiplier(streak) {
  return 1 + Math.min(streak, 5) * 0.1;
}
