import { SpotType, VehicleType } from "./enums";
import { Vehicle } from "./Vehicle";

export class ParkingSpot {
  isOccupied: boolean;
  vehicle: Vehicle | null;
  constructor(
    public spotId: number,
    public spotType: SpotType,
  ) {
    this.isOccupied = false;
    this.vehicle = null;
  }

  canFitVehicle(vehicleType: VehicleType) {
    return (
      !this.isOccupied && vehicleType.toString() === this.spotType.toString()
    );
  }

  parkVehicle(vehicle: Vehicle) {
    this.isOccupied = true;
    this.vehicle = vehicle;
  }

  unParkVehicle() {
    this.isOccupied = false;
    this.vehicle = null;
  }
}
