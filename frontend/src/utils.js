export function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getPerformanceMessage(score, total) {
  const ratio = score / total;

  if (ratio >= 0.775) { // 31/40 = 0.775
    return 'Excellent';
  }

  if (ratio >= 0.4) { // 16/40 = 0.4
    return 'Good Job';
  }

  return 'Needs Improvement';
}
