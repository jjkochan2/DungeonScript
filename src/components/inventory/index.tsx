import type { Inventory } from "@/types/game";
import { Text, View } from "react-native";
import { styles } from "./styles";

type Props = {
	inventory: Inventory
}

export default function Inventory({ inventory }: Props) {
	return (
		<View style={styles.container}>
			<Text>Inventory</Text>
			{inventory.map((item, index) => (
				<View key={`${item}-${index}`}>
					<Text>{item.item} x{item.quantity}</Text>
				</View>
			))}
		</View>
	)
}