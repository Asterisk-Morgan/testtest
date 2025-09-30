import React from 'react';
import { STAGE } from '../../lib/stage';

interface NextBlockProps {
  nextTetromino: any; // TODO: 型をより具体的にする
}

const NextBlock: React.FC<NextBlockProps> = ({ nextTetromino }) => {
  // プレビュー用の小さなグリッドを生成
  const stage: STAGE = Array.from(Array(4), () => new Array(4).fill([0, 'clear']));

  nextTetromino.shape.forEach((row: any[], y: number) => {
    row.forEach((value, x) => {
      if (value !== 0) {
        stage[y][x] = [value, 'merged'];
      }
    });
  });

  return (
    <div className="p-4 bg-gray-800 border-2 border-gray-500 rounded-lg text-white">
      <h2 className="text-lg font-bold mb-2">Next</h2>
      <div className="grid grid-rows-4 grid-cols-4 gap-px">
        {stage.map((row, y) =>
          row.map((cell, x) => {
            const color = cell[0] !== 0 ? nextTetromino.color : 'bg-gray-900';
            return <div key={`${y}-${x}`} className={`w-8 h-8 ${color}`}></div>;
          })
        )}
      </div>
    </div>
  );
};

export default NextBlock;