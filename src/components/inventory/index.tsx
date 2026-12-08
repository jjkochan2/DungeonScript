import type { Inventory } from "@/types/game";
import { Text, View } from "react-native";
import Slot from "./slot";
import { styles } from "./styles";

type Props = {
	inventory: Inventory
}

export default function Inventory({ inventory }: Props) {
	return (
		<View style={styles.container}>
			<View style={styles.title}>
				<Text>Inventory</Text>
			</View>
			<View style={styles.grid}>
				{inventory.map((item, index) => (
					<View key={`${item}-${index}`} style={styles.slot}>
						<Slot slot={item} />
					</View>
				))}
			</View>
		</View>
	)
}