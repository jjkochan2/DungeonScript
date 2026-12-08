import type { Direction, GameState } from "@/types/game";

export function movePlayer(
	gameState: GameState,
	direction: Direction,
): GameState {
	const { board, inventory, script } = gameState;

	// Find the player's current position
	const player = board.tiles
		.flat()
		.find((tile) => tile.occupant?.name === "player");

	if (!player) return gameState;

	let row = player.row;
	let col = player.col;

	if (direction === "up") row--;
	else if (direction === "down") row++;
	else if (direction === "left") col--;
	else if (direction === "right") col++;

	// Copy tiles
	const tiles = board.tiles.map((tilesRow) =>
		tilesRow.map((tile) => ({ ...tile })),
	);

	// Update facing
	const playerOccupant = tiles[player.row][player.col].occupant;

	if (playerOccupant?.name === "player") {
		playerOccupant.facing = direction;
	}

	// Check boundaries
	if (
		row < 0 ||
		row >= board.tiles.length ||
		col < 0 ||
		col >= board.tiles[row].length
	) {
		return {
			...gameState,
			board: { ...board, tiles },
		};
	}

	// Check destination occupancy
	if (tiles[row][col].occupant !== null) {
		return {
			...gameState,
			board: { ...board, tiles },
		};
	}

	// Move player
	tiles[player.row][player.col].occupant = null;
	tiles[row][col].occupant = playerOccupant;

	return {
		...gameState,
		board: {
			...board,
			tiles,
		},
	};
}