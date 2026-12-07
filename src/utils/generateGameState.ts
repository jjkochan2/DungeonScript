import type { GameState, Inventory } from "@/types/game";
import { generateBoard } from "./generateBoard";
import { generatePlayer } from "./generatePlayer";

export function generateGameState(boardRows: number = 13, boardColumns: number = 13): GameState {
	const board = generateBoard(boardRows, boardColumns)
	const player = generatePlayer(board)
	board.tiles[player.row][player.col].occupant = player;
	const inventory: Inventory = []

	return {
		board,
		inventory
	}
}