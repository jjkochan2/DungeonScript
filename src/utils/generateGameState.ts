import type { GameState, Item } from "@/types/game";
import { generateBoard } from "./generateBoard";
import { generatePlayer } from "./generatePlayer";

export function generateGameState(boardRows: number = 9, boardColumns: number = 9): GameState {
	const board = generateBoard(boardRows, boardColumns)
	const player = generatePlayer(board)
	board.tiles[player.row][player.col].occupant = player;
	const inventory: Item[] = ["apple", "gold"]

	return {
		board,
		inventory
	}
}