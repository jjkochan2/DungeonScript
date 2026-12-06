import { colors } from "@/consts/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    flex: 1,
  },
  tile: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.tileBorder,
  },
  water: {
    backgroundColor: colors.water,
  },
  land: {
    backgroundColor: colors.land,
  },
  occupant: {
    width: "50%",
    height: "50%",
    alignSelf: "center",
    marginTop: "25%",
  },
});
