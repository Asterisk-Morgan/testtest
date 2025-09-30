import React from 'react';
import GameBoard from './GameBoard';
import ScoreDisplay from './ScoreDisplay';
import NextBlock from './NextBlock';
import { useTetris } from '../../hooks/use-tetris';

const TetrisGame: React.FC = () => {
  const [player, stage, score, gameOver, startGame, movePlayer, dropPlayer, playerRotate, hardDrop, keyUp, nextTetromino] = useTetris();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (gameOver) return;

    if (e.keyCode === 37) { // 左矢印
      movePlayer(-1);
    } else if (e.keyCode === 39) { // 右矢印
      movePlayer(1);
    } else if (e.keyCode === 40) { // 下矢印
      dropPlayer();
    } else if (e.keyCode === 38) { // 上矢印
      playerRotate(stage, 1);
    } else if (e.keyCode === 32) { // スペースキー
      hardDrop();
    }
  };

  return (
    <div 
      className="w-full h-screen bg-gray-900 text-white flex items-center justify-center" 
      onKeyDown={handleKeyDown} 
      onKeyUp={keyUp} 
      tabIndex={0} // イベントを受け取るために必要
    >
      <div className="flex gap-8">
        <div className="w-96 p-4 bg-gray-800 border-2 border-gray-500 rounded-lg">
          <GameBoard stage={stage} />
        </div>
        <aside className="flex flex-col gap-8">
          {gameOver ? (
            <div className="p-4 bg-red-500 border-2 border-red-300 rounded-lg text-center">
              <h2 className="text-2xl font-bold">GAME OVER</h2>
              <button onClick={startGame} className="mt-4 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">
                New Game
              </button>
            </div>
          ) : (
            <>
              <ScoreDisplay score={score} />
              {nextTetromino && <NextBlock nextTetromino={nextTetromino} />}
              <button onClick={startGame} className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600">
                New Game
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default TetrisGame;