import { GameSymbol } from "./GameSymbol";

export class Player {
  constructor(
    public id: string,
    public name: string,
    public score: number,
    public symbol: GameSymbol,
  ) {}
}
