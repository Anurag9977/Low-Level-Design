import { VehicleType } from "./enums";
import { Level } from "./Level";
import { ParkingSpot } from "./ParkingSpot";
import { Ticket } from "./Ticket";
import { Vehicle } from "./Vehicle";

export class ParkingLot {
  levels: Level[];
  constructor() {
    this.levels = [];
  }

  addLevel(level: Level) {
    this.levels.push(level);
  }

  findParkingSpot(vehicleType: VehicleType) {
    let parkingSpot: ParkingSpot | null = null;
    for (const level of this.levels) {
      const spotInLevel = level.findParkingSpot(vehicleType);
      if (spotInLevel) {
        parkingSpot = spotInLevel;
        break;
      }
    }
    if (parkingSpot) {
      return parkingSpot;
    }
    throw new Error(
      `No parking spot available for vehicle type ${vehicleType}`,
    );
  }

  assignVehicleToSpot(vehicle: Vehicle): Ticket {
    const spot = this.findParkingSpot(vehicle.vehicleType);
    spot.parkVehicle(vehicle);
    console.log(
      `Vehicle ${vehicle.vehicleNumber} parked in spot ${spot.spotId}`,
    );
    return new Ticket(
      vehicle.vehicleNumber,
      vehicle.vehicleType,
      spot,
      new Date(),
    );
  }

  unAssignVehicleFromSpot(ticket: Ticket) {
    ticket.parkingSpot.unParkVehicle();
    console.log(
      `Vehicle ${ticket.vehicleNumber} unparked from spot ${ticket.parkingSpot.spotId}\n
      Total cost: ${ticket.calculateCost(new Date())}`,
    );
  }
}
