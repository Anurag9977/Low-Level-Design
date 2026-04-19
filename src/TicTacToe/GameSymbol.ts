export class GameSymbol {
  constructor(public mark: string) {}

  isValidMark(mark: string): boolean {
    return mark !== "_";
  }
}
