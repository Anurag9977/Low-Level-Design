import { IObserver } from "./IObserver";

export class ConsoleNotifier implements IObserver {
  updateMessage(message: string): void {
    console.log(`[Console-Notifier] ${message}`);
  }
}
