import GameState from "@/components/gameState";
import { Direction } from "@/types/game";
import { act } from "@/utils/act";
import { generateGameState } from "@/utils/generateGameState";
import { movePlayer } from "@/utils/movePlayer";
import { useEffect, useState } from "react";

export default function Play() {
  const [gameState, setGameState] = useState(() =>
    generateGameState(),
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {

      if (event.code === "Space") {
        event.preventDefault();

        // Spacebar action goes here
        setGameState((previousState) =>
          act(previousState),
        );
        return;
      }

      let direction: Direction | null = null;

      if (event.key === "ArrowUp") direction = "up";
      else if (event.key === "ArrowDown") direction = "down";
      else if (event.key === "ArrowLeft") direction = "left";
      else if (event.key === "ArrowRight") direction = "right";

      if (direction !== null) {
        event.preventDefault();

        setGameState((previousState) =>
          movePlayer(previousState, direction),
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return <GameState gameState={gameState} setGameState={setGameState}/>;
}
