"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Piece = {
  shape: number[][];
  color: string;
};

type NextBlockProps = {
  piece: Piece | null;
};

const NextBlock: React.FC<NextBlockProps> = ({ piece }) => {
  const previewGridSize = 4;
  const grid = Array.from({ length: previewGridSize }, () => Array(previewGridSize).fill(null));

  if (piece) {
    const shape = piece.shape;
    const yOffset = Math.floor((previewGridSize - shape.length) / 2);
    const xOffset = Math.floor((previewGridSize - (shape[0]?.length || 0)) / 2);

    shape.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell) {
          const gridY = y + yOffset;
          const gridX = x + xOffset;
          if (gridY < previewGridSize && gridX < previewGridSize) {
            grid[gridY][gridX] = piece.color;
          }
        }
      });
    });
  }

  return (
    <Card>
      <CardHeader className="p-4">
        <CardTitle className="text-lg">Next</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div
          className="grid gap-px bg-border"
          style={{
            gridTemplateRows: `repeat(${previewGridSize}, 1fr)`,
            gridTemplateColumns: `repeat(${previewGridSize}, 1fr)`,
            width: '80px',
            height: '80px',
            borderRadius: 'var(--radius)',
          }}
        >
          {grid.map((row, y) =>
            row.map((color, x) => (
              <div
                key={`${y}-${x}`}
                className="w-full aspect-square"
                style={{ 
                  backgroundColor: color || 'transparent',
                  borderRadius: '2px'
                }}
              />
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default NextBlock;
