export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export type Board = (string | null)[][];

export const createBoard = (): Board =>
  Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));

export const TETROMINOES: { [key: string]: { shape: number[][] } } = {
  'I': {
    shape: [
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 1, 0, 0],
    ],
  },
  'J': {
    shape: [
      [0, 1, 0],
      [0, 1, 0],
      [1, 1, 0],
    ],
  },
  'L': {
    shape: [
      [0, 1, 0],
      [0, 1, 0],
      [0, 1, 1],
    ],
  },
  'O': {
    shape: [
      [1, 1],
      [1, 1],
    ],
  },
  'S': {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  'T': {
    shape: [
      [0, 0, 0],
      [1, 1, 1],
      [0, 1, 0],
    ],
  },
  'Z': {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
};

export const TETROMINO_KEYS = ['I', 'J', 'L', 'O', 'S', 'T', 'Z'];

// Cyclical sequence of colors: Blue, Purple, Red.
export const BLOCK_COLORS = ['#0000FF', '#800080', '#FF0000'];
