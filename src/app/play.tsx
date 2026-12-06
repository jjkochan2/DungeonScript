import { colors } from "@/consts/colors";
import { styles } from "@/styles/play";
import type { Board } from "@/types/game";
import { generateBoard } from "@/utils/generateBoard";
import { useState } from "react";
import { PixelRatio, useWindowDimensions, View } from "react-native";

const boardRows = 9;
const boardColumns = 9;
const minimumPadding = 200;

export default function Play() {
  const [gameMap] = useState<Board>(() =>
    generateBoard(boardRows, boardColumns),
  );

  const { width, height } = useWindowDimensions();

  const tilePixelSize = Math.floor(
    ((Math.min(width, height) - minimumPadding) * PixelRatio.get()) /
    boardRows,
  );

  const gridSize = (tilePixelSize * boardRows) / PixelRatio.get();

  return (
    <View style={styles.container}>
      <View style={{ width: gridSize, height: gridSize }}>
        {gameMap.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((tile, columnIndex) => (
              <View
                key={`${rowIndex}-${columnIndex}`}
                style={[
                  styles.tile,
                  tile.type === "water" ? styles.water : styles.land,
                ]}
              >
                {tile.occupant && (
                  <View
                    style={[
                      styles.occupant,
                      { backgroundColor: colors[tile.occupant] },
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}