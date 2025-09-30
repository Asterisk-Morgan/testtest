# **App Name**: Python Tetris Single File

## Core Features:

- Game Board Initialization: Initialize a 10x20 grid for the Tetris game board.
- Tetromino Generation: Randomly generate one of the seven standard Tetris tetrominoes (I, O, T, L, J, S, Z).
- Player Input Handling: Enable player control of the falling tetromino using keyboard inputs: left/right arrow keys for horizontal movement, up arrow key for rotation, down arrow key for soft drop, and spacebar for hard drop.
- Line Clearing and Scoring: Detect and clear complete horizontal lines, shifting the blocks above downward. Award points based on the number of lines cleared simultaneously.
- Game Over Condition: Implement a game over condition when new blocks are blocked from spawning, because the stack has reached the top of the game board.
- Next Block Preview: Display the next tetromino to appear, somewhere on the screen.
- Block Coloring: Generate an ordered list of colors that get cycled through on each spawning of a block

## Style Guidelines:

- Background color: Dark gray (#1E1E1E) to provide a contrasting backdrop.
- Block colors: Use a cyclical sequence of colors for the blocks: Blue (#0000FF), Purple (#800080), and Red (#FF0000).
- Font: 'Inter' sans-serif font will be used. Inter provides a clean, modern look suitable for displaying the score and game instructions, which is important for readability.
- Score display: Position the score display prominently on the screen, outside the main game board area. The next block preview area will be positioned next to the game board.
- Falling block animation: Implement a smooth, consistent falling animation for the blocks to improve the visual experience.