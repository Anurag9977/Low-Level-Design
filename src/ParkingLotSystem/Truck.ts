import { VehicleType } from "./enums";
import { Vehicle } from "./Vehicle";

export class Truck extends Vehicle {
  constructor(public vehicleNumber: string) {
    super(vehicleNumber, VehicleType.LARGE);
  }
}
