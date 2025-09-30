import React from 'react';
import { STAGE } from '../../lib/stage';
import { TETROMINOS } from '../../lib/tetris-constants';

interface GameBoardProps {
  stage: STAGE;
}

const GameBoard: React.FC<GameBoardProps> = ({ stage }) => {
  // stageが空配列の場合にエラーが発生するのを防ぐガード節
  if (!stage || stage.length === 0 || !stage[0]) {
    return null; // もしくはローディング表示など
  }

  return (
    <div className="grid gap-px" style={{ gridTemplateRows: `repeat(${stage.length}, 1fr)`, gridTemplateColumns: `repeat(${stage[0].length}, 1fr)` }}>
      {stage.map((row, y) =>
        row.map((cell, x) => {
          const tetrominoKey = cell[0] as keyof typeof TETROMINOS;
          const color = TETROMINOS[tetrominoKey]?.color || 'bg-gray-900';
          const border = cell[0] === 0 ? 'border-gray-700' : 'border-gray-500';
          return <div key={`${y}-${x}`} className={`aspect-square ${color} border-b border-r ${border}`}></div>;
        })
      )}
    </div>
  );
};

export default GameBoard;