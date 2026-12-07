import type { GameState } from "@/types/game";
import { View } from "react-native";
import GameBoard from "../gameBoard";
import { styles } from "./styles";
import Inventory from "../inventory";

type Props = {
  gameState: GameState;
};

export default function GameStateComponent({ gameState }: Props) {

  return (
    <View style={styles.container}>
      <GameBoard
        board={gameState.board}
      />
      <Inventory
        inventory={gameState.inventory}
      />
    </View>
  );
}
