"use client";

import { useState, useCallback, useEffect } from 'react';
import {
  BOARD_WIDTH,
  BOARD_HEIGHT,
  createBoard,
  TETROMINOES,
  TETROMINO_KEYS,
  BLOCK_COLORS,
  type Board,
} from '@/lib/tetris-constants';

type Player = {
  pos: { x: number; y: number };
  tetromino: number[][];
  color: string;
  collided: boolean;
};

type Piece = {
  shape: number[][];
  color: string;
};

export const useTetrisGame = () => {
  const [board, setBoard] = useState<Board>(createBoard());
  const [player, setPlayer] = useState<Player | null>(null);
  const [nextPiece, setNextPiece] = useState<Piece | null>(null);
  const [colorIndex, setColorIndex] = useState(0);

  const [score, setScore] = useState(0);
  const [rows, setRows] = useState(0);
  const [level, setLevel] = useState(0);
  const [gameOver, setGameOver] = useState(true);
  const [dropTime, setDropTime] = useState<number | null>(null);

  const linePoints = [40, 100, 300, 1200];

  const randomPiece = useCallback((): Piece => {
    const randTetromino = TETROMINO_KEYS[Math.floor(Math.random() * TETROMINO_KEYS.length)];
    const newColorIndex = (colorIndex + 1) % BLOCK_COLORS.length;
    setColorIndex(newColorIndex);
    return {
      shape: TETROMINOES[randTetromino].shape,
      color: BLOCK_COLORS[colorIndex],
    };
  }, [colorIndex]);

  const resetPlayer = useCallback(() => {
    const newPiece = nextPiece || randomPiece();
    const newNextPiece = randomPiece();

    setNextPiece(newNextPiece);

    const newPlayer = {
      pos: { x: BOARD_WIDTH / 2 - 1, y: 0 },
      tetromino: newPiece.shape,
      color: newPiece.color,
      collided: false,
    };

    if (checkCollision(newPlayer, board, { x: 0, y: 0 })) {
      setGameOver(true);
      setDropTime(null);
    } else {
      setPlayer(newPlayer);
    }
  }, [board, nextPiece, randomPiece]);

  const startGame = useCallback(() => {
    setBoard(createBoard());
    setScore(0);
    setRows(0);
    setLevel(0);
    setGameOver(false);
    setDropTime(1000);
    setNextPiece(randomPiece());
    setColorIndex(0);
    // We call resetPlayer inside a timeout to ensure state has updated
    setTimeout(() => {
      setPlayer(null); // Will trigger resetPlayer in the drop useEffect
    }, 0);
  }, [randomPiece]);

  const checkCollision = (
    player: Player,
    board: Board,
    { x: moveX, y: moveY }: { x: number; y: number }
  ): boolean => {
    for (let y = 0; y < player.tetromino.length; y += 1) {
      for (let x = 0; x < player.tetromino[y].length; x += 1) {
        if (player.tetromino[y][x] !== 0) {
          if (
            !board[y + player.pos.y + moveY] ||
            !board[y + player.pos.y + moveY][x + player.pos.x + moveX] ||
            board[y + player.pos.y + moveY][x + player.pos.x + moveX] !== null
          ) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const updatePlayerPos = ({ x, y, collided }: { x: number; y: number; collided?: boolean }) => {
    if (!player) return;
    setPlayer(prev => {
      if (!prev) return null;
      return {
        ...prev,
        pos: { x: (prev.pos.x += x), y: (prev.pos.y += y) },
        collided: collided !== undefined ? collided : prev.collided,
      };
    });
  };

  const movePlayer = (dir: number) => {
    if (!player || gameOver) return;
    if (!checkCollision(player, board, { x: dir, y: 0 })) {
      updatePlayerPos({ x: dir, y: 0 });
    }
  };

  const drop = () => {
    if (!player || gameOver) return;
    
    if (rows > (level + 1) * 10) {
        setLevel(prev => prev + 1);
        setDropTime(1000 / (level + 1) + 200);
    }

    if (!checkCollision(player, board, { x: 0, y: 1 })) {
      updatePlayerPos({ x: 0, y: 1 });
    } else {
      if (player.pos.y < 1) {
        setGameOver(true);
        setDropTime(null);
        return;
      }
      updatePlayerPos({ x: 0, y: 0, collided: true });
    }
  };
  
  const hardDrop = () => {
    if (!player || gameOver) return;
    let y = 0;
    while (!checkCollision(player, board, { x: 0, y: y + 1 })) {
      y++;
    }
    updatePlayerPos({ x: 0, y, collided: true });
  };

  const rotate = (matrix: number[][]): number[][] => {
    const rotatedTetromino = matrix.map((_, index) =>
      matrix.map(col => col[index])
    );
    return rotatedTetromino.map(row => row.reverse());
  };

  const rotatePlayer = () => {
    if (!player || gameOver) return;
    const clonedPlayer = JSON.parse(JSON.stringify(player));
    clonedPlayer.tetromino = rotate(clonedPlayer.tetromino);

    const pos = clonedPlayer.pos.x;
    let offset = 1;
    while (checkCollision(clonedPlayer, board, { x: 0, y: 0 })) {
        clonedPlayer.pos.x += offset;
        offset = -(offset + (offset > 0 ? 1 : -1));
        if (offset > clonedPlayer.tetromino[0].length) {
            clonedPlayer.pos.x = pos; // Reset if we can't find a position
            return;
        }
    }

    setPlayer(clonedPlayer);
  };

  useEffect(() => {
    if (player?.collided) {
      setBoard(prevBoard => {
        const newBoard = JSON.parse(JSON.stringify(prevBoard));
        player.tetromino.forEach((row, y) => {
          row.forEach((value, x) => {
            if (value !== 0) {
              newBoard[y + player.pos.y][x + player.pos.x] = player.color;
            }
          });
        });

        // Sweep rows
        const sweptBoard = newBoard.reduce((ack: Board, row) => {
            if (row.every(cell => cell !== null)) {
                setRows(prev => prev + 1);
                setScore(prev => prev + linePoints[0] * (level + 1));
                ack.unshift(new Array(newBoard[0].length).fill(null));
                return ack;
            }
            ack.push(row);
            return ack;
        }, []);
        
        let clearedLines = newBoard.length - sweptBoard.length;
        if(clearedLines > 0) {
            setRows(prev => prev + clearedLines);
            setScore(prev => prev + linePoints[clearedLines - 1] * (level + 1));
        }

        return sweptBoard;
      });
      resetPlayer();
    }
  }, [player, resetPlayer, level, linePoints]);

  useEffect(() => {
    if (!player && !gameOver) {
      resetPlayer();
    }
  }, [player, gameOver, resetPlayer]);
  
  useEffect(() => {
    const handleKeyDown = ({ keyCode }: KeyboardEvent) => {
      if (gameOver) return;

      if (keyCode === 37) { // Left Arrow
        movePlayer(-1);
      } else if (keyCode === 39) { // Right Arrow
        movePlayer(1);
      } else if (keyCode === 40) { // Down Arrow
        drop();
      } else if (keyCode === 38) { // Up Arrow
        rotatePlayer();
      } else if (keyCode === 32) { // Space
        hardDrop();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [board, gameOver, player]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (dropTime && !gameOver) {
      interval = setInterval(() => {
        drop();
      }, dropTime);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [dropTime, gameOver, player]);


  return { board, score, rows, level, nextPiece, gameOver, startGame };
};
