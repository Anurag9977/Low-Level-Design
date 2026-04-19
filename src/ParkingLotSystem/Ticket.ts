import { VehicleType } from "./enums";
import { ParkingSpot } from "./ParkingSpot";

export class Ticket {
  static counter: number = 0;
  ticketNumber: number;
  constructor(
    public vehicleNumber: string,
    public vehicleType: VehicleType,
    public parkingSpot: ParkingSpot,
    public entryTime: Date,
  ) {
    this.ticketNumber = ++Ticket.counter;
  }

  calculateCost(exitTime: Date) {
    const hours =
      (exitTime.getTime() - (this.entryTime.getTime() - 60 * 60 * 1000)) /
      (1000 * 60 * 60);
    return hours * 10;
  }
}
