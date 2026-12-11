export function getDomainProgress(correct: number, total: number) {
  return { hasAnswers: total > 0, percent: total > 0 ? Math.round((correct / total) * 100) : 0 };
}
