import React from 'react';

interface ScoreDisplayProps {
  score: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score }) => {
  return (
    <div className="p-4 bg-gray-800 border-2 border-gray-500 rounded-lg text-white">
      <h2 className="text-lg font-bold">Score</h2>
      <p className="text-4xl font-mono">{score}</p>
    </div>
  );
};

export default ScoreDisplay;