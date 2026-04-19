import { Board } from "./Board";
import { GameSymbol } from "./GameSymbol";
import { IRuleStrategy } from "./IRuleStrategy";

export class StandardRule implements IRuleStrategy {
  checkWin(board: Board, symbol: GameSymbol): boolean {
    // ROW CHECK
    for (let i = 0; i < board.size; i++) {
      let win = true;
      for (let j = 0; j < board.size; j++) {
        if (board.getCell(i, j).mark !== symbol.mark) {
          win = false;
          break;
        }
      }
      if (win) {
        return true;
      }
    }

    // COLUMN CHECK
    for (let j = 0; j < board.size; j++) {
      let win = true;
      for (let i = 0; i < board.size; i++) {
        if (board.getCell(j, i).mark !== symbol.mark) {
          win = false;
          break;
        }
      }
      if (win) {
        return true;
      }
    }

    // LEFT DIAGONAL CHECK
    let win = true;
    for (let i = 0; i < board.size; i++) {
      if (board.getCell(i, i).mark !== symbol.mark) {
        win = false;
        break;
      }
    }
    if (win) {
      return true;
    }

    // RIGHT DIAGONAL CHECK
    win = true;
    for (let i = 0; i < board.size; i++) {
      if (board.getCell(i, board.size - 1 - i).mark !== symbol.mark) {
        win = false;
        break;
      }
    }
    return win;
  }

  checkDraw(board: Board): boolean {
    for (let i = 0; i < board.size; i++) {
      for (let j = 0; j < board.size; j++) {
        if (board.isCellEmpty(i, j)) {
          return false;
        }
      }
    }
    return true;
  }

  isValidMove(board: Board, row: number, col: number): boolean {
    return board.isCellEmpty(row, col);
  }
}
