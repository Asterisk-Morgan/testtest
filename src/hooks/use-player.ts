import { useState, useCallback } from 'react';
import { TETROMINOS, randomTetromino, GRID_WIDTH } from '../lib/tetris-constants';
import { checkCollision } from '../lib/game-helpers';
import { STAGE } from '../lib/stage';

export const usePlayer = () => {
  const [player, setPlayer] = useState({
    pos: { x: 0, y: 0 },
    tetromino: TETROMINOS[0],
    collided: false,
  });
  const [nextTetromino, setNextTetromino] = useState(randomTetromino());

  const rotate = (matrix: any[][], dir: number) => {
    const rotatedTetro = matrix.map((_, index) => matrix.map(col => col[index]));
    if (dir > 0) return rotatedTetro.map(row => row.reverse());
    return rotatedTetro.reverse();
  };

  const playerRotate = (stage: STAGE, dir: number) => {
    const clonedPlayer = JSON.parse(JSON.stringify(player));
    clonedPlayer.tetromino.shape = rotate(clonedPlayer.tetromino.shape, dir);

    const pos = clonedPlayer.pos.x;
    let offset = 1;
    while (checkCollision(clonedPlayer, stage, { x: 0, y: 0 })) {
      clonedPlayer.pos.x += offset;
      offset = -(offset + (offset > 0 ? 1 : -1));
      if (offset > clonedPlayer.tetromino.shape[0].length) {
        rotate(clonedPlayer.tetromino.shape, -dir);
        clonedPlayer.pos.x = pos;
        return;
      }
    }
    setPlayer(clonedPlayer);
  };

  const updatePlayerPos = ({ x, y, collided }: { x: number, y: number, collided: boolean }) => {
    setPlayer(prev => ({
      ...prev,
      pos: { x: prev.pos.x + x, y: prev.pos.y + y },
      collided,
    }));
  };

  const resetPlayer = useCallback(() => {
    setPlayer({
      pos: { x: GRID_WIDTH / 2 - 1, y: 0 },
      tetromino: nextTetromino,
      collided: false,
    });
    setNextTetromino(randomTetromino());
  }, [nextTetromino]);

  return [player, nextTetromino, updatePlayerPos, resetPlayer, playerRotate] as const;
};
