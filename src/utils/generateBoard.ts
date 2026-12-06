import type { Board, Tile, TileOccupant } from "@/types/game";

export function generateBoard(rows: number, columns: number): Board {
	const board: Board = [];

	for (let row = 0; row < rows; row++) {
		const currentRow: Tile[] = [];

		for (let col = 0; col < columns; col++) {
			const type = Math.random() > 0.5 ? "land" : "water";
			let occupant: TileOccupant = null;
			if (type !== "land") {
				if (Math.random() < 0.1) {
					occupant = "shipwreck"
				} else {
					occupant = null;
				}
			}
			else if (Math.random() < 0.3) {
				occupant = Math.random() > 0.5 ? "tree" : "rock"
			}
			const tile: Tile = {
				row,
				col,
				type: type,
				occupant: occupant
			};

			currentRow.push(tile);
		}

		board.push(currentRow);
	}

	return board;
}