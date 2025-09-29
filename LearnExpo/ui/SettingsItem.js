import { Pressable, Text, StyleSheet, View, Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const SettingsItem = ({ icon, title, action }) => {
  const { navigate, setOptions } = useNavigation();

  return (
    <Pressable
      onPress={() => navigate("generalSettings", { title })}
      style={({ pressed }) => pressed && { opacity: 0.75 }}
    >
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

        <Ionicons name="chevron-forward-outline" size={20} color="white" />
      </View>
    </Pressable>
  );
};

export default SettingsItem;

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    margin: 8,
  },
});
