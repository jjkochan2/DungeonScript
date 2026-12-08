import { GameState } from "@/types/game";
import { act } from "./act";
import { delay } from "./delay";
import { movePlayer } from "./movePlayer";

type Props = {
	gameState: GameState;
	setGameState: (gameState: GameState) => void;
};

export async function playScript({ gameState, setGameState }: Props) {
	for (const command of gameState.script) {
		for (let i = 0; i < command.repeat; i++) {
			if (command.type === "move") {
				gameState = movePlayer(gameState, command.direction);
			} else if (command.type === "act") {
				gameState = act(gameState);
			}

			// Tell React about the updated game state
			setGameState(gameState);

			// Wait before executing the next command
			await delay(1);
		}
	}

	// Advance to the next day
	gameState = {
		...gameState,
		dayNumber: gameState.dayNumber + 1
	};

	setGameState(gameState);
}