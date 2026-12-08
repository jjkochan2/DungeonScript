import type { GameState, Inventory, Script } from "@/types/game";
import { generateBoard } from "./generateBoard";
import { generatePlayer } from "./generatePlayer";

export function generateGameState(boardRows: number = 13, boardColumns: number = 13): GameState {
	const board = generateBoard(boardRows, boardColumns)
	const player = generatePlayer(board)
	board.tiles[player.row][player.col].occupant = player;
	const inventory: Inventory = []
	const script: Script = [
		{ type: "move", direction: "up", repeat: 9 },
		// { type: 'act', repeat: 10 },
		// { type: "move", direction: "right", repeat: 9 },
		// { type: 'act', repeat: 10 },
		// { type: "move", direction: "down", repeat: 9 },
		// { type: 'act', repeat: 10 },
		// { type: "move", direction: "left", repeat: 9 },
		// { type: 'act', repeat: 10 },
	]
	const dayNumber = 1;
	const energy = 1;

	return {
		board,
		inventory,
		script,
		dayNumber,
		energy,
	}
}