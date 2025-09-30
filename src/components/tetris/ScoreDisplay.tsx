"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type ScoreDisplayProps = {
  score: number;
  rows: number;
  level: number;
};

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score, rows, level }) => {
  return (
    <Card>
      <CardHeader className="p-4">
        <CardTitle className="text-lg">Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 p-4 pt-0 text-sm">
        <div className="flex justify-between"><span>Score:</span> <span>{score}</span></div>
        <div className="flex justify-between"><span>Lines:</span> <span>{rows}</span></div>
        <div className="flex justify-between"><span>Level:</span> <span>{level}</span></div>
      </CardContent>
    </Card>
  );
};

export default ScoreDisplay;
