import { View, ImageBackground, StyleSheet, Image } from "react-native";
import Colors from "../utils/Colors";

export default function Banner() {
  return (
    <View style={styles.banner}>
      <Image source={require("../assets/photo.png")} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 250,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: Colors.tertiary200,
    borderRadius: 12,
  },
});
