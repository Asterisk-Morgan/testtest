"use client";

import React from 'react';
import { useTetrisGame } from '@/hooks/use-tetris-game';
import GameBoard from './GameBoard';
import NextBlock from './NextBlock';
import ScoreDisplay from './ScoreDisplay';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Space } from 'lucide-react';

const Instructions = () => (
  <Card>
    <CardHeader className="p-4">
      <CardTitle className="text-lg">Controls</CardTitle>
    </CardHeader>
    <CardContent className="space-y-2 p-4 pt-0 text-sm">
      <div className="flex items-center gap-4"><ArrowLeft className="w-4 h-4" /> Move Left</div>
      <div className="flex items-center gap-4"><ArrowRight className="w-4 h-4" /> Move Right</div>
      <div className="flex items-center gap-4"><ArrowDown className="w-4 h-4" /> Soft Drop</div>
      <div className="flex items-center gap-4"><ArrowUp className="w-4 h-4" /> Rotate</div>
      <div className="flex items-center gap-4"><Space className="w-4 h-4" /> Hard Drop</div>
    </CardContent>
  </Card>
);

const TetrisGame = () => {
  const { board, score, rows, level, nextPiece, gameOver, startGame } = useTetrisGame();

  return (
    <div className="flex flex-col lg:flex-row gap-4 sm:gap-8 items-start justify-center p-4">
      <div className="relative shadow-2xl rounded-lg">
        <GameBoard board={board} />
        {gameOver && (
          <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center rounded-[var(--radius)] text-center p-4">
            <h2 className="text-4xl font-bold text-white mb-4">Game Over</h2>
            <Button onClick={startGame} size="lg">Play Again</Button>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-4 w-full sm:w-[200px] flex-shrink-0">
        <Button onClick={startGame} className="w-full" size="lg">
          {gameOver ? 'New Game' : 'Restart'}
        </Button>
        <ScoreDisplay score={score} rows={rows} level={level} />
        <NextBlock piece={nextPiece} />
        <Instructions />
      </div>
    </div>
  );
};

export default TetrisGame;
