import { Pressable, Text, StyleSheet, View, Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Colors from "../utils/Colors";
import { useNavigation } from "@react-navigation/native";

const SettingsStatus = ({ icon, title, status }) => {
  const { navigate } = useNavigation();
  return (
    <View style={styles.main}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 16,
        }}
      >
        <Ionicons name={icon} size={20} color="white" />
        <Text
          style={{
            color: "white",
            fontFamily: "poppin",
            fontSize: 16,
          }}
        >
          {title}
        </Text>
      </View>
      <Pressable onPress={() => navigate("generalSettings", { title })}>
        {status}
      </Pressable>
    </View>
  );
};

export default SettingsStatus;

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    margin: 8,
  },
});
