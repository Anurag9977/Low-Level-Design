import { VehicleType } from "./enums";

export abstract class Vehicle {
  constructor(
    public vehicleNumber: string,
    public vehicleType: VehicleType,
  ) {}
}
