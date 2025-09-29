import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
const Card = ({ children }) => {
  return (
    <LinearGradient
      colors={["#33ca9d", "#005d70"]}
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 18,
        borderRadius: 10,
        backgroundColor: "rgba(92, 167, 241, 0.27)",
        elevation: 1,
      }}
    >
      {children}
    </LinearGradient>
  );
};

export default Card;

const styles = StyleSheet.create({
  card: {},
});
