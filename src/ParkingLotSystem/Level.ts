import { VehicleType } from "./enums";
import { ParkingSpot } from "./ParkingSpot";
import { Vehicle } from "./Vehicle";

export class Level {
  parkingSpots: ParkingSpot[];
  constructor(public floorNumber: number) {
    this.parkingSpots = [];
  }

  findParkingSpot(vehicleType: VehicleType) {
    const parkingSpot = this.parkingSpots.find((spot) =>
      spot.canFitVehicle(vehicleType),
    );
    if (!parkingSpot) {
      return null;
    }
    return parkingSpot;
  }

  assignVehicleToSpot(vehicle: Vehicle) {
    const parkingSpot = this.findParkingSpot(vehicle.vehicleType);
    if (parkingSpot) {
      parkingSpot.parkVehicle(vehicle);
    }
  }
}
