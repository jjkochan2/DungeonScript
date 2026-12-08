import { Slot } from "@/types/game";
import { Text, View } from "react-native";
import { items } from "./items";
import { styles } from "./styles";

type Props = {
	slot: Slot
}


export default function SlotComponent({ slot }: Props) {
	if (!slot.item) return null;
	const ItemComponent = items[slot.item];

	return (
		<View style={styles.container}>
			<View style={{ width: "100%", aspectRatio: 1 }}>
				<ItemComponent />
			</View>
			<View style={{ flex: 1 }}>
				<Text>{slot.item} x{slot.quantity}</Text>
			</View>
		</View>
	);
}