import type { GameState } from "@/types/game";
import { playScript } from "@/utils/playScript";
import { Pressable, Text, View } from "react-native";
import GameBoard from "../gameBoard";
import Inventory from "../inventory";
import ScriptComponent from "../script";
import { styles } from "./styles";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  gameState: GameState;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
};

export default function GameStateComponent({ gameState, setGameState }: Props) {

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, alignItems: 'center', gap: 10 }}>
        <ScriptComponent
          script={gameState.script}
          onPlay={async () => {
            await playScript({
              gameState,
              setGameState
            });
          }}
        />
        <Text>Day {gameState.dayNumber}</Text>
        <Text>Energy {gameState.energy}</Text>
        <Pressable
          // onPress={}
        >
          <Ionicons name="add-circle" size={24} color="green" />
        </Pressable>
      </View>
      <View style={{ flex: 3, justifyContent: 'center', alignItems: 'center' }}>
        <GameBoard
          board={gameState.board}
        />
      </View>
      <View style={{ flex: 1 }}>
        <Inventory
          inventory={gameState.inventory}
        />
      </View>
    </View>
  );
}
