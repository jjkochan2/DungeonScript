import { GameState, Item, Tile } from "@/types/game";

export function harvestTarget(
	target: Tile,
	gameState: GameState,
): GameState {

	let item: Item | null = null;

	const roll = Math.random();

	if (target.occupant?.name === "tree") {

		if (roll < 0.75) item = "wood";
		else if (roll < 0.95) item = "seed";
		else item = "apple";

	} else if (target.occupant?.name === "rock") {
		if (roll < 0.75) item = "stone";
		else if (roll < 0.95) item = "coal";
		else item = "gold";
	} else if (target.occupant?.name === "shipwreck") {
		if (roll < 0.75) item = "wood";
		else if (roll < 0.95) item = "cloth";
		else item = "pearl";
	}

	if (item === null) return gameState;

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