import type { GameState } from "@/types/game";
import { generateBoard } from "./generateBoard";
import { generatePlayer } from "./generatePlayer";

export function generateGameState(boardRows: number, boardColumns: number): GameState {
	const board = generateBoard(boardRows, boardColumns)
	const player = generatePlayer(board)
	board.tiles[player.row][player.col].occupant = player;

	return {
		board
	}
}