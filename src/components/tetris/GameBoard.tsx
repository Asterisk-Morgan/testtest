"use client";

import React from 'react';
import type { Board } from '@/lib/tetris-constants';

type CellProps = {
  color: string | null;
};

// Memoized cell for performance optimization
const Cell: React.FC<CellProps> = ({ color }) => (
  <div
    className="w-full aspect-square"
    style={{
      backgroundColor: color || 'transparent',
      boxShadow: color ? 'inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.4)' : 'none',
      borderRadius: '2px',
    }}
  />
);
const MemoizedCell = React.memo(Cell);

type GameBoardProps = {
  board: Board;
};

const GameBoard: React.FC<GameBoardProps> = ({ board }) => {
  return (
    <div
      className="grid gap-px p-1 bg-border"
      style={{
        gridTemplateRows: `repeat(${board.length}, 1fr)`,
        gridTemplateColumns: `repeat(${board[0].length}, 1fr)`,
        border: '4px solid hsl(var(--border))',
        borderRadius: 'var(--radius)',
        width: 'clamp(200px, 40vw, 300px)',
        aspectRatio: '10 / 20',
      }}
    >
      {board.map((row, y) =>
        row.map((color, x) => <MemoizedCell key={`${y}-${x}`} color={color} />)
      )}
    </div>
  );
};

export default GameBoard;
