import { STAGE } from './stage';

export const checkCollision = (player: any, stage: STAGE, { x: moveX, y: moveY }: { x: number, y: number }) => {
  for (let y = 0; y < player.tetromino.shape.length; y += 1) {
    for (let x = 0; x < player.tetromino.shape[y].length; x += 1) {
      // 1. テトリミノのセルをチェック
      if (player.tetromino.shape[y][x] !== 0) {
        if (
          // 2. 移動先のy座標がゲームボードの範囲内かチェック
          !stage[y + player.pos.y + moveY] ||
          // 3. 移動先のx座標がゲームボードの範囲内かチェック
          !stage[y + player.pos.y + moveY][x + player.pos.x + moveX] ||
          // 4. 移動先のセルがすでに埋まっていないかチェック
          stage[y + player.pos.y + moveY][x + player.pos.x + moveX][1] !== 'clear'
        ) {
          return true; // 衝突あり
        }
      }
    }
  }
  return false; // 衝突なし
};
