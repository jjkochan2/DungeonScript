import type { Player } from "@/types/game";
import { View } from "react-native";
import { styles } from "./styles";

type Props = {
	player: Player
}

export default function Player({ player }: Props) {
	return (
		<View style={styles.container}>
			<View style={[
				styles.direction,
				styles[player.facing],
			]} />
		</View>
	)
}