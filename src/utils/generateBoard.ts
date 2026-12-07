import type { Board, Tile, TileOccupant } from "@/types/game";

export function generateBoard(rows: number, columns: number): Board {
	const tiles: Tile[][] = [];
	const center = {
		row: Math.floor(rows / 2),
		col: Math.floor(columns / 2),
	}

	for (let row = 0; row < rows; row++) {
		const currentRow: Tile[] = [];

		for (let col = 0; col < columns; col++) {
			const type = Math.random() > 0.5 ? "land" : "water";
			let occupant: TileOccupant = null;
			if (row === center.row && col === center.col) {
				occupant = null
			} else if (type !== "land") {
				if (Math.random() < 0.1) {
					occupant = { name: "shipwreck" };
				}
			} else if (Math.random() < 0.3) {
				occupant = Math.random() > 0.5 ? { name: "tree" } : { name: "rock" };
			}

			const tile: Tile = {
				row,
				col,
				type,
				occupant,
			};

			currentRow.push(tile);
		}

		tiles.push(currentRow);
	}

	return {
		tiles,
		center: () => ({
			row: Math.floor(tiles.length / 2),
			col: Math.floor(tiles[0].length / 2),
		}),
		rows: () => Math.floor(tiles.length),
		cols: () => Math.floor(tiles[0].length)
	};
}