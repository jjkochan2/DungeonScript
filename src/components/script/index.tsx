import { Script } from "@/types/game"
import { Ionicons } from "@expo/vector-icons"
import { Pressable, Text, View } from "react-native"
import { styles } from "./styles"

type Props = {
	script: Script
	onPlay: () => void
}

export default function ScriptComponent({ script, onPlay }: Props) {
	return (
		<View style={styles.container}>
			<View style={styles.title}>
				<Text style={{ fontWeight: 'bold' }}>Script</Text>
			</View>
			<View style={styles.list}>
				{script.map((command, index) => (
					<View key={`${command}-${index}`} style={styles.entry}>
						<Text>
							{command.type} {"direction" in command ? command.direction : ""} x{command.repeat}
						</Text>
					</View>
				))}
			</View>
			<Pressable
				style={styles.playButton}
				onPress={onPlay}
			>
				<Ionicons name="play" size={24} color="green" />
			</Pressable>
		</View>
	)
}