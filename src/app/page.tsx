import TetrisGame from "@/components/tetris/TetrisGame";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
      <h1 className="text-4xl md:text-5xl font-bold font-headline mb-8 tracking-tighter text-center">
        Python Tetris Single File
      </h1>
      <TetrisGame />
    </main>
  );
}
