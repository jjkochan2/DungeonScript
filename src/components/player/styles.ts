import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "magenta",
		position: "relative",
	},

	direction: {
		position: "absolute",
		width: 6,
		height: 6,
		backgroundColor: "white",
	},

	up: {
		top: 0,
		left: "50%",
		marginLeft: -3,
	},

	down: {
		bottom: 0,
		left: "50%",
		marginLeft: -3,
	},

	left: {
		left: 0,
		top: "50%",
		marginTop: -3,
	},

	right: {
		right: 0,
		top: "50%",
		marginTop: -3,
	},
});