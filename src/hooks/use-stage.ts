import { useState } from 'react';
import { createStage } from '../lib/stage';

export const useStage = () => {
  const [stage, setStage] = useState(createStage());
  const [rowsCleared, setRowsCleared] = useState(0);

  return [stage, setStage, rowsCleared, setRowsCleared] as const;
};
