import { colors } from "@/consts/colors";
import { Board } from "@/types/game";
import { PixelRatio, Text, useWindowDimensions, View } from "react-native";
import Player from "../player";
import { styles } from "./styles";

type Props = {
	board: Board;
};

export default function GameBoard({ board }: Props) {
	const { width, height } = useWindowDimensions();
	const boardRows = board.rows();

	const tilePixelSize = Math.floor(
		((Math.min(width, height)) * PixelRatio.get()) / boardRows,
	);
	const gridSize = (tilePixelSize * boardRows) / PixelRatio.get();

	return (
		<View style={{ width: gridSize, height: gridSize }}>
			{board.tiles.map((row, rowIndex) => (
				<View key={rowIndex} style={styles.row}>
					{row.map((tile, columnIndex) => (
						<View
							key={`${rowIndex}-${columnIndex}`}
							style={[
								styles.tile,
								tile.type === "water" ? styles.water : styles.land,
							]}
						>
							{tile.occupant && tile.occupant.name !== "player" && (
								<View
									style={[
										styles.occupant,
										{ backgroundColor: colors[tile.occupant.name] },
									]}
								/>
							)}
							{tile.occupant?.name === "player" && (
								<View
									style={styles.occupant}
								>
									<Player player={tile.occupant} />
								</View>
							)}
						</View>
					))}
				</View>
			))}
		</View>
	)
}