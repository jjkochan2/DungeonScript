import { GameState, Item } from "@/types/game";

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

	// Harvest tree
	if (target.occupant?.name === "tree") {
		const item: Item = "wood";
		const existingItem = gameState.inventory.find(
			(entry) => entry.item === item,
		);

		const inventory = existingItem
			? gameState.inventory.map((entry) =>
				entry.item === item
					? { ...entry, quantity: entry.quantity + 1 }
					: entry,
			)
			: [...gameState.inventory, { item, quantity: 1 }];

		return {
			...gameState,
			inventory,
		};
	}

	// Harvest stone
	if (target.occupant?.name === "rock") {
		const item: Item = "stone";
		const existingItem = gameState.inventory.find(
			(entry) => entry.item === item,
		);

		const inventory = existingItem
			? gameState.inventory.map((entry) =>
				entry.item === item
					? { ...entry, quantity: entry.quantity + 1 }
					: entry,
			)
			: [...gameState.inventory, { item, quantity: 1 }];

		return {
			...gameState,
			inventory,
		};
	}

	return gameState;
}