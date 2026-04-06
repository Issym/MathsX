import { useEffect, useState } from 'react';
import { loadMistakes, saveMistakes } from '../storage/mistakeStorage';

export const useMistakes = (topicId: string) => {
  const [mistakes, setMistakes] = useState<any[]>([]);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const all = await loadMistakes();
    setMistakes(all[topicId] || []);
  };

  const addMistake = async (mistake: any) => {
    const all = await loadMistakes();
    const current = all[topicId] || [];

    const updated = [...current, mistake];
    all[topicId] = updated;

    await saveMistakes(all);
    setMistakes(updated);
  };

  return { mistakes, addMistake };
};
