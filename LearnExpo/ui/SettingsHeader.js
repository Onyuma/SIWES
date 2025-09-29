import { Text, StyleSheet, View, Pressable } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Colors from "../utils/Colors";
import { useNavigation } from "@react-navigation/native";
const SettingsHeader = () => {
  return (
    <View style={styles.main}>
      <View
        style={{
          backgroundColor: Colors.tertiary200,
          borderRadius: 8,
          padding: 6,
        }}
      >
        <Ionicons name="chevron-back-outline" size={25} color="white" />
      </View>

      <Text style={{ color: "white", fontFamily: "open-sans", fontSize: 20 }}>
        Settings
      </Text>
      <View></View>
    </View>
  );
};

export default SettingsHeader;

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
