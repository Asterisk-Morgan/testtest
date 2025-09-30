// ゲームボードのサイズ
export const GRID_WIDTH = 10;
export const GRID_HEIGHT = 20;

// テトリミノの形状と色を定義
export const TETROMINOS = {
  0: { shape: [[0]], color: 'bg-transparent' }, // 空の形状
  I: {
    shape: [
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
      [0, 'I', 0, 0],
    ],
    color: 'bg-cyan-500',
  },
  J: {
    shape: [
      [0, 'J', 0],
      [0, 'J', 0],
      ['J', 'J', 0],
    ],
    color: 'bg-blue-500',
  },
  L: {
    shape: [
      [0, 'L', 0],
      [0, 'L', 0],
      [0, 'L', 'L'],
    ],
    color: 'bg-orange-500',
  },
  O: {
    shape: [
      ['O', 'O'],
      ['O', 'O'],
    ],
    color: 'bg-yellow-500',
  },
  S: {
    shape: [
      [0, 'S', 'S'],
      ['S', 'S', 0],
      [0, 0, 0],
    ],
    color: 'bg-green-500',
  },
  T: {
    shape: [
      ['T', 'T', 'T'],
      [0, 'T', 0],
      [0, 0, 0],
    ],
    color: 'bg-purple-500',
  },
  Z: {
    shape: [
      ['Z', 'Z', 0],
      [0, 'Z', 'Z'],
      [0, 0, 0],
    ],
    color: 'bg-red-500',
  },
};

// ランダムなテトリミノを生成する関数
export const randomTetromino = () => {
  const tetrominos = 'IJLOSTZ';
  const randTetromino = tetrominos[Math.floor(Math.random() * tetrominos.length)];
  return TETROMINOS[randTetromino as keyof typeof TETROMINOS];
};

// 指定された配色サイクル
// 今回はTailwindの色名で表現し、randomTetrominoでランダムに選択するため直接は使いませんが、
// 要件に合わせてサイクリックにしたい場合はこの配列を利用します。
export const COLOR_CYCLE = ['bg-blue-500', 'bg-purple-500', 'bg-red-500'];