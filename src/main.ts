// import { Bike } from "./ParkingLotSystem/Bike";
// import { Car } from "./ParkingLotSystem/Car";
// import { SpotType } from "./ParkingLotSystem/enums";
// import { Level } from "./ParkingLotSystem/Level";
// import { ParkingLot } from "./ParkingLotSystem/ParkingLot";
// import { ParkingSpot } from "./ParkingLotSystem/ParkingSpot";
// import { Vehicle } from "./ParkingLotSystem/Vehicle";
// import promptSync from "prompt-sync";
// const prompt = promptSync();

// import { Board } from "./TicTacToe/Board";
// import { ConsoleNotifier } from "./TicTacToe/ConsoleNotifier";
// import { Game } from "./TicTacToe/Game";
// import { GameSymbol } from "./TicTacToe/GameSymbol";
// import { Player } from "./TicTacToe/Player";
// import { StandardRule } from "./TicTacToe/StandardRule";
import * as collections from "typescript-collections";
// const car: Vehicle = new Car("ABC-123");
// const bike = new Bike("DEF-456");
// const truck = new Car("GHI-789");
// const bike1 = new Bike("JKL-012");

// const level1 = new Level(1);
// const level2 = new Level(2);
// const level3 = new Level(3);

// level1.parkingSpots.push(
//   new ParkingSpot(1, SpotType.SMALL),
//   new ParkingSpot(2, SpotType.MEDIUM),
//   new ParkingSpot(3, SpotType.LARGE),
// );

// level2.parkingSpots.push(
//   new ParkingSpot(4, SpotType.LARGE),
//   new ParkingSpot(5, SpotType.LARGE),
//   new ParkingSpot(6, SpotType.LARGE),
// );

// level3.parkingSpots.push(
//   new ParkingSpot(7, SpotType.MEDIUM),
//   new ParkingSpot(8, SpotType.MEDIUM),
//   new ParkingSpot(9, SpotType.MEDIUM),
// );

// const parkingLot = new ParkingLot();

// parkingLot.addLevel(level1);
// parkingLot.addLevel(level2);
// parkingLot.addLevel(level3);

// const carTicket = parkingLot.assignVehicleToSpot(car);
// const bikeTicket = parkingLot.assignVehicleToSpot(bike);
// const truckTicket = parkingLot.assignVehicleToSpot(truck);
// parkingLot.unAssignVehicleFromSpot(bikeTicket);
// const bikeTicket1 = parkingLot.assignVehicleToSpot(bike1);

// const input = prompt("Enter input: ");
// console.log("Input: ", input);

// const tictactoe = new Game(new Board(3), [], new StandardRule(), []);

// tictactoe.addObserver(new ConsoleNotifier());
// tictactoe.addPlayer(new Player("P1", "Radha", 0, new GameSymbol("X")));
// tictactoe.addPlayer(new Player("P2", "Krishna", 0, new GameSymbol("O")));
// tictactoe.play();

const dequeue = new collections.LinkedList();
