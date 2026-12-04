import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>DungeonScript</Text>
      <Pressable onPress={() => router.push("/play")}>
        <Ionicons name="play" size={24} color="black" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
