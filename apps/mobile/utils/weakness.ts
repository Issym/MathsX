export const getWeaknessLevel = (accuracy: number) => {
  if (accuracy < 40) return 'critical';
  if (accuracy < 70) return 'weak';
  return 'strong';
};
