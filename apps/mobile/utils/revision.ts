export const shouldRevise = (lastPracticed: number) => {
  const now = Date.now();
  const diff = now - lastPracticed;

  const oneDay = 24 * 60 * 60 * 1000;

  return diff > oneDay;
};
