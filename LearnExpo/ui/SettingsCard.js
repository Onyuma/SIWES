import { Pressable, Text, StyleSheet, View } from "react-native";
import Colors from "../utils/Colors";

const SettingsCard = ({ children }) => {
  return <View style={styles.main}>{children}</View>;
};

export default SettingsCard;

const styles = StyleSheet.create({
  main: {
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: "stretch",
    backgroundColor: Colors.tertiary200,
    borderRadius: 12,
    overflow: "hidden",
  },
});
