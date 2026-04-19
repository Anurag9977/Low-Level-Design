import { VehicleType } from "./enums";
import { Vehicle } from "./Vehicle";

export class Bike extends Vehicle {
  constructor(public vehicleNumber: string) {
    super(vehicleNumber, VehicleType.SMALL);
  }
}
