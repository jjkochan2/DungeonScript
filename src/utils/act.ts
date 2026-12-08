import { GameState } from "@/types/game";
import { harvestTarget } from "./harvestTarget";

export function act(gameState: GameState): GameState {
	const { tiles } = gameState.board;

	// Find player
	const player = tiles
		.flat()
		.find((tile) => tile.occupant?.name === "player");

	if (!player) return gameState;

	let row = player.row;
	let col = player.col;

	// Calculate target position
	if (player.occupant?.name === "player") {
		if (player.occupant.facing === "up") row--;
		else if (player.occupant.facing === "down") row++;
		else if (player.occupant.facing === "left") col--;
		else if (player.occupant.facing === "right") col++;
	}

	// Check boundaries
	if (
		row < 0 ||
		row >= tiles.length ||
		col < 0 ||
		col >= tiles[row].length
	) {
		return gameState;
	}

	const target = tiles[row][col];

	return harvestTarget(target, gameState);
}