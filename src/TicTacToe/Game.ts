import { Board } from "./Board";
import { IObserver } from "./IObserver";
import { IRuleStrategy } from "./IRuleStrategy";
import { Player } from "./Player";
import PromptSync from "prompt-sync";
const prompt = PromptSync();

export class Game {
  isGameOver: boolean = false;
  constructor(
    public board: Board,
    public players: Array<Player>,
    public rule: IRuleStrategy,
    public observers: Array<IObserver>,
  ) {}

  addObserver(observer: IObserver) {
    this.observers.push(observer);
  }

  addPlayer(player: Player) {
    this.players.push(player);
  }

  notifyObservers(message: string) {
    this.observers.forEach((observer) => {
      observer.updateMessage(message);
    });
  }

  play() {
    let currentPlayerIndex = 0;
    if (this.players.length < 2) {
      console.log("Not enough players");
      return;
    }
    this.notifyObservers("TIC TAC TOE GAME STARTED");
    while (!this.isGameOver) {
      this.board.displayBoard();
      const currentPlayer = this.players[currentPlayerIndex];
      const row = Number(
        prompt(
          `${currentPlayer.name} - ${currentPlayer.symbol.mark} => Enter Row: `,
        ),
      );
      const col = Number(
        prompt(
          `${currentPlayer.name} - ${currentPlayer.symbol.mark} => Enter Column: `,
        ),
      );

      if (this.rule.isValidMove(this.board, row, col)) {
        this.board.markCell(row, col, currentPlayer.symbol);
        this.board.displayBoard();
        if (this.rule.checkWin(this.board, currentPlayer.symbol)) {
          this.isGameOver = true;
          currentPlayer.score++;
          this.notifyObservers(`Player ${currentPlayer.name} wins!`);
        } else if (this.rule.checkDraw(this.board)) {
          this.isGameOver = true;
          this.notifyObservers("Game Draw!");
        } else {
          this.notifyObservers(`Player ${currentPlayer.name} made a move`);
          currentPlayerIndex = (currentPlayerIndex + 1) % this.players.length;
        }
      } else {
        console.log("Invalid Move, Try again!");
        continue;
      }
    }
    this.notifyObservers("TIC TAC TOE GAME ENDED");
  }
}
