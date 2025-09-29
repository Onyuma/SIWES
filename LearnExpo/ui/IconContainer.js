import { Pressable, StyleSheet, View } from "react-native";
export default function IconContainer({ icon, containerStyle }) {
  return (
    <View style={containerStyle}>
      <View style={styles.icon}>{icon}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    flex: 1,
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  },
});
