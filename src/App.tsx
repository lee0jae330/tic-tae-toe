import { useState } from "react";

interface BoardCellProps {
  mark: string;
  onClick: () => void;
}

const BoardCell = ({ mark, onClick }: BoardCellProps) => {
  return (
    <div
      style={{
        display: "flex",
        width: "40px",
        height: "40px",
        justifyContent: "center",
        alignItems: "center",
        border: "1px solid black",
      }}
      onClick={mark === "" ? onClick : undefined}
    >
      {mark}
    </div>
  );
};

const INITIAL_BOARD: string[][] = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

export const App = () => {
  const [turn, setTurn] = useState<boolean>(true);
  const [board, setBoard] = useState<string[][]>(INITIAL_BOARD);
  const [history, setHistory] = useState<string[][][]>([INITIAL_BOARD]);
  const [order, setOrder] = useState<number>(0);
  const [winner, setWinner] = useState<string | null>(null);

  const checkWinner = (newBoard: string[][]) => {
    for (let i = 0; i < 3; i++) {
      if (
        newBoard[i][0] === newBoard[i][1] &&
        newBoard[i][1] === newBoard[i][2] &&
        newBoard[i][0] !== ""
      ) {
        setWinner(board[i][0]);
        return;
      }
      if (
        newBoard[0][i] === newBoard[1][i] &&
        newBoard[1][i] === newBoard[2][i] &&
        newBoard[0][i] !== ""
      ) {
        setWinner(newBoard[0][i]);
        return;
      }
    }

    if (
      newBoard[0][0] === newBoard[1][1] &&
      newBoard[1][1] === newBoard[2][2] &&
      newBoard[0][0] !== ""
    ) {
      setWinner(newBoard[0][0]);
      return;
    }
    if (
      newBoard[0][2] === newBoard[1][1] &&
      newBoard[1][1] === newBoard[2][0] &&
      newBoard[0][2] !== ""
    ) {
      setWinner(newBoard[0][2]);
      return;
    }
    setWinner(null);
  };

  const handleClickCell = (rowIndex: number, columnIndex: number) => {
    if (winner) return;
    const newBoard = board.map((row, rIdx) => {
      return row.map((cell, cIdx) => {
        if (rIdx === rowIndex && cIdx === columnIndex) {
          return turn ? "X" : "O";
        }
        return cell;
      });
    });
    checkWinner(newBoard);
    setBoard(newBoard);
    setHistory((prev) => {
      return [...prev.slice(0, order + 1), newBoard];
    });
    setOrder(order + 1);
    setTurn(!turn);
  };

  const handleClickHistory = (historyIndex: number) => {
    setOrder(historyIndex);
    if (historyIndex === 0) {
      setBoard(INITIAL_BOARD);
    } else {
      setBoard(history[historyIndex]);
    }
    setTurn(historyIndex % 2 === 0);
    checkWinner(history[historyIndex]);
  };

  console.log(winner);

  return (
    <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
      <div>
        {winner ? <p>Winner: {winner}</p> : <p>{turn ? "X" : "O"}'s turn</p>}

        <div style={{ display: "flex" }}>
          {board.map((row, rowIndex) => {
            return (
              <div style={{ display: "flex", flexDirection: "column" }}>
                {row.map((cell, columnIndex) => {
                  return (
                    <BoardCell
                      mark={cell}
                      onClick={() => handleClickCell(rowIndex, columnIndex)}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {history.map((boardHistory, idx) => {
          return (
            <div
              key={boardHistory.toString()}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <p>{idx}.</p>
              <button
                style={{
                  width: "fit-content",
                  height: "fit-content",
                  padding: "4px 8px",
                }}
                onClick={() => handleClickHistory(idx)}
              >
                {idx === 0 ? "Go to game start" : `Go to move #${idx}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
