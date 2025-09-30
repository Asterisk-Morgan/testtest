"use client"; // Reactフックを使用するため、クライアントコンポーネントとして指定

import TetrisGame from "../components/tetris/TetrisGame";

export default function Home() {
  return (
    <main className="bg-gray-900">
      <TetrisGame />
    </main>
  );
}