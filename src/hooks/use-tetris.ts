import { useState, useEffect } from 'react';
import { usePlayer } from './use-player';
import { useStage } from './use-stage';
import { useGameStatus } from './use-game-status';
import { checkCollision } from '../lib/game-helpers';
import { createStage, STAGE } from '../lib/stage';
import { useInterval } from './use-interval';

export const useTetris = () => {
  const [dropTime, setDropTime] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const [player, nextTetromino, updatePlayerPos, resetPlayer, playerRotate] = usePlayer();
  const [stage, setStage, rowsCleared, setRowsCleared] = useStage();
  const [score, setScore, rows, setRows, level, setLevel] = useGameStatus(rowsCleared);

  const movePlayer = (dir: number) => {
    if (!checkCollision(player, stage, { x: dir, y: 0 })) {
      updatePlayerPos({ x: dir, y: 0, collided: false });
    }
  };

  const startGame = () => {
    setStage(createStage());
    setDropTime(1000);
    resetPlayer();
    setGameOver(false);
    setScore(0);
    setRows(0);
    setLevel(0);
  };

  const drop = () => {
    if (rows > (level + 1) * 10) {
      setLevel(prev => prev + 1);
      setDropTime(1000 / (level + 1) + 200);
    }

    if (!checkCollision(player, stage, { x: 0, y: 1 })) {
      updatePlayerPos({ x: 0, y: 1, collided: false });
    } else {
      if (player.pos.y < 1) {
        setGameOver(true);
        setDropTime(null);
      }
      // 1. プレイヤーをマージする
      const newStage = stage.map(row =>
        row.map(cell => (cell[1] === 'clear' ? [0, 'clear'] : cell))
      ) as STAGE;

      player.tetromino.shape.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            newStage[y + player.pos.y][x + player.pos.x] = [
              value,
              'merged',
            ];
          }
        });
      });

      // 2. 行を消去する
      let clearedCount = 0;
      const finalStage = newStage.reduce((ack, row) => {
        if (row.findIndex(cell => cell[0] === 0) === -1) {
          clearedCount += 1;
          ack.unshift(new Array(newStage[0].length).fill([0, 'clear']));
          return ack;
        }
        ack.push(row);
        return ack;
      }, [] as STAGE);
      
      setRowsCleared(clearedCount);
      setStage(finalStage);
      resetPlayer();
    }
  };

  const keyUp = ({ keyCode }: React.KeyboardEvent<HTMLDivElement>) => {
    if (!gameOver) {
      if (keyCode === 40) {
        setDropTime(1000 / (level + 1) + 200);
      }
    }
  };

  const dropPlayer = () => {
    setDropTime(null);
    drop();
  };

  const hardDrop = () => {
    let tempY = 0;
    while (!checkCollision(player, stage, { x: 0, y: tempY + 1 })) {
      tempY++;
    }
    updatePlayerPos({ x: 0, y: tempY, collided: false }); // ハードドロップは即座に次のdrop()で処理
    drop();
  };

  useInterval(() => {
    drop();
  }, dropTime);

  // playerも返り値に含める
  return [player, stage, score, gameOver, startGame, movePlayer, dropPlayer, playerRotate, hardDrop, keyUp, nextTetromino] as const;
};
