import type { Board, Player } from "@/types/game";

export function generatePlayer(board: Board): Player {
	const center = board.center();

	return {
		row: center.row,
		col: center.col,
		name: "player",
		facing: "up",
	};
}