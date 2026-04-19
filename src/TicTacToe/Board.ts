import { GameSymbol } from "./GameSymbol";

export class Board {
  board: Array<Array<GameSymbol>> = [];
  emptySymbol: GameSymbol = new GameSymbol("_");
  constructor(public size: number) {
    for (let i = 0; i < size; i++) {
      this.board.push(Array.from({ length: size }, () => this.emptySymbol));
    }
  }

  isCellEmpty(row: number, col: number): boolean {
    if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
      return false;
    }
    return this.board[row][col].mark === "_";
  }

  getCell(row: number, col: number): GameSymbol {
    if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
      return this.emptySymbol;
    }
    return this.board[row][col];
  }

  markCell(row: number, col: number, symbol: GameSymbol): boolean {
    if (row < 0 || row >= this.size || col < 0 || col >= this.size) {
      return false;
    }
    if (!this.isCellEmpty(row, col)) {
      return false;
    }
    this.board[row][col] = symbol;
    return true;
  }

  displayBoard(): void {
    for (let i = 0; i < this.size; i++) {
      console.log(this.board[i].map((symbol) => symbol.mark).join(" "));
      console.log("\n");
    }
  }
}
