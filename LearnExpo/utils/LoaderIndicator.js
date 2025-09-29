import { ActivityIndicator, View, StyleSheet } from "react-native";
import Colors from "./Colors";
const LoaderIndicator = () => {
  return (
    <View style={styles.overlay}>
      <View style={styles.container}>
        <ActivityIndicator size={60} color="white" />
      </View>
    </View>
  );
};

export default LoaderIndicator;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  container: {
    padding: 20,
    backgroundColor: "#10172a",
    borderRadius: 10,
  },
});
