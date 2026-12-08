export type TileType = "land" | "water";
export type TileOccupant = Tree | Rock | Shipwreck | Player | null

export type Tree = {
	name: "tree";
};

export type Rock = {
	name: "rock"
};

export type Shipwreck = {
	name: "shipwreck"
}

export type Tile = {
	row: number;
	col: number;
	type: TileType;
	occupant: TileOccupant;
};

export type Board = {
	tiles: Tile[][];
	center: () => {
		row: number
		col: number
	}
	rows: () => number
	cols: () => number
};

export type Player = {
	row: number;
	col: number;
	name: "player";
	facing: Direction
};

export type GameState = {
	board: Board;
	inventory: Inventory;
	script: Script;
	dayNumber: number;
	energy: number;
};

export type Direction = "up" | "down" | "left" | "right";

export type TreeDrops = "wood" | "seed" | "apple"
export type RockDrops = "stone" | "coal" | "gold"
export type ShipWreckDrops = "wood" | "cloth" | "pearl"
export type Drops = TreeDrops | RockDrops | ShipWreckDrops

export type Item = Drops

export type Slot = { item: Item | null, quantity: number }

export type Inventory = Slot[];

export type MoveCommand = {
	type: "move",
	direction: Direction,
	repeat: number
}

export type ActCommand = {
	type: "act",
	repeat: number
}

export type Command = MoveCommand | ActCommand

export type Script = Command[];