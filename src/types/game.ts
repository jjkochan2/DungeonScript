export type TileType = "land" | "water";
export type TileOccupant = "tree" | "rock" | "shipwreck" | null

export type Tile = {
	row: number;
	col: number;
	type: TileType;
	occupant: TileOccupant;
};

export type Board = Tile[][];