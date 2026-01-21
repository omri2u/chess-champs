import { useState, useEffect } from 'react';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import type { Square } from 'chess.js';

interface ChessBoardProps {
  initialPosition?: string; // FEN notation
  onMove?: (move: { from: string; to: string; promotion?: string }) => void;
  interactive?: boolean;
  highlightSquares?: string[];
  boardWidth?: number;
  showHint?: boolean;
}

export default function ChessBoard({
  initialPosition = 'start',
  onMove,
  interactive = true,
  highlightSquares = [],
  boardWidth = 400,
  showHint = false,
}: ChessBoardProps) {
  const [game, setGame] = useState(new Chess(initialPosition));
  const [moveFrom, setMoveFrom] = useState<Square | null>(null);
  const [rightClickedSquares, setRightClickedSquares] = useState<{ [key: string]: any }>({});
  const [optionSquares, setOptionSquares] = useState<{ [key: string]: any }>({});

  useEffect(() => {
    setGame(new Chess(initialPosition));
  }, [initialPosition]);

  function getMoveOptions(square: Square) {
    const moves = game.moves({
      square,
      verbose: true,
    });
    if (moves.length === 0) {
      setOptionSquares({});
      return false;
    }

    const newSquares: { [key: string]: any } = {};
    moves.map((move) => {
      newSquares[move.to] = {
        background:
          game.get(move.to as Square) && game.get(move.to as Square)!.color !== game.get(square)!.color
            ? 'radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)'
            : 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
        borderRadius: '50%',
      };
      return move;
    });
    newSquares[square] = {
      background: 'rgba(255, 255, 0, 0.4)',
    };
    setOptionSquares(newSquares);
    return true;
  }

  function onSquareClick(square: Square) {
    if (!interactive) return;

    // If no piece selected yet
    if (!moveFrom) {
      const hasMoveOptions = getMoveOptions(square);
      if (hasMoveOptions) setMoveFrom(square);
      return;
    }

    // Attempt to make move
    try {
      const gameCopy = new Chess(game.fen());
      const move = gameCopy.move({
        from: moveFrom,
        to: square,
        promotion: 'q', // Always promote to queen for simplicity
      });

      // Invalid move
      if (move === null) {
        const hasMoveOptions = getMoveOptions(square);
        if (hasMoveOptions) setMoveFrom(square);
        return;
      }

      // Valid move
      setGame(gameCopy);
      setMoveFrom(null);
      setOptionSquares({});

      // Notify parent component
      if (onMove) {
        onMove({
          from: moveFrom,
          to: square,
          promotion: move.promotion,
        });
      }
    } catch (error) {
      console.error('Move error:', error);
    }
  }

  function onSquareRightClick(square: Square) {
    const colour = 'rgba(0, 0, 255, 0.4)';
    setRightClickedSquares({
      ...rightClickedSquares,
      [square]:
        rightClickedSquares[square] && rightClickedSquares[square].backgroundColor === colour
          ? undefined
          : { backgroundColor: colour },
    });
  }

  // Combine option squares with highlight squares
  const customSquareStyles: { [key: string]: any } = {
    ...optionSquares,
    ...rightClickedSquares,
  };

  // Add highlight styles
  highlightSquares.forEach((square) => {
    customSquareStyles[square] = {
      ...customSquareStyles[square],
      boxShadow: 'inset 0 0 0 3px rgba(34, 197, 94, 0.8)',
    };
  });

  return (
    <div className="chess-board-wrapper">
      <Chessboard
        position={game.fen()}
        onSquareClick={onSquareClick}
        onSquareRightClick={onSquareRightClick}
        boardWidth={boardWidth}
        customSquareStyles={customSquareStyles}
        arePiecesDraggable={false}
      />
      {showHint && (
        <div className="mt-2 text-sm text-gray-600 dark:text-gray-400 text-center">
          Click on a piece to see possible moves, then click where you want to move it!
        </div>
      )}
    </div>
  );
}
