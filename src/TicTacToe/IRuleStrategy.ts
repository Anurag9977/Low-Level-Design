import { Board } from "./Board";
import { GameSymbol } from "./GameSymbol";

export interface IRuleStrategy {
  checkWin(board: Board, symbol: GameSymbol): boolean;
  checkDraw(board: Board): boolean;
  isValidMove(board: Board, row: number, col: number): boolean;
}
