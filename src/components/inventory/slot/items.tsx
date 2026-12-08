import { colors } from "@/consts/colors";
import { Item } from "@/types/game";
import { View } from "react-native";

export const items: Record<Item, React.ComponentType> = {
	wood: () => <View style={{ flex: 1, backgroundColor: colors.tree }} />,
	seed: () => <View style={{ flex: 1, backgroundColor: colors.seed }} />,
	apple: () => <View style={{ flex: 1, backgroundColor: colors.apple }} />,
	stone: () => <View style={{ flex: 1, backgroundColor: colors.rock }} />,
	coal: () => <View style={{ flex: 1, backgroundColor: colors.coal }} />,
	gold: () => <View style={{ flex: 1, backgroundColor: colors.gold }} />,
	cloth: () => <View style={{ flex: 1, backgroundColor: colors.cloth }} />,
	pearl: () => <View style={{ flex: 1, backgroundColor: colors.pearl }} />,
};