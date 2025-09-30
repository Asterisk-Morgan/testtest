import { GRID_WIDTH, GRID_HEIGHT } from './tetris-constants';

// 型定義
export type STAGE_CELL = [string | number, string]; // [テトリミノの文字 or 0, セルの状態]
export type STAGE = STAGE_CELL[][];

// ゲームステージを生成する関数
export const createStage = (): STAGE =>
  Array.from(Array(GRID_HEIGHT), () =>
    new Array(GRID_WIDTH).fill([0, 'clear'])
  );
