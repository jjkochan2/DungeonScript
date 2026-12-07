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
	board: Board
	inventory: Inventory
};

export type Direction = "up" | "down" | "left" | "right";

export type Item = "wood" | "stone" | "gold" | "apple" | "pearl"

export type Inventory = { item: Item, quantity: number }[];