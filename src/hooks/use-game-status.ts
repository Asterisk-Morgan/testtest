import { useState, useEffect, useCallback } from 'react';

export const useGameStatus = (rowsCleared: number) => {
  const [score, setScore] = useState(0);
  const [rows, setRows] = useState(0);
  const [level, setLevel] = useState(0);

  // 1行: 40, 2行: 100, 3行: 300, 4行: 1200
  const linePoints = [40, 100, 300, 1200];

  const calcScore = useCallback(() => {
    // 消去した行数があるかチェック
    if (rowsCleared > 0) {
      // テトリス（4行消し）の場合の計算方法
      setScore(prev => prev + linePoints[rowsCleared - 1] * (level + 1));
      setRows(prev => prev + rowsCleared);
    }
  }, [level, linePoints, rowsCleared]);

  useEffect(() => {
    calcScore();
  }, [calcScore, rowsCleared, score]);

  return [score, setScore, rows, setRows, level, setLevel] as const;
};
