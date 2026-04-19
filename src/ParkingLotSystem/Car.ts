import { VehicleType } from "./enums";
import { Vehicle } from "./Vehicle";

export class Car extends Vehicle {
  constructor(public vehicleNumber: string) {
    super(vehicleNumber, VehicleType.MEDIUM);
  }
}
