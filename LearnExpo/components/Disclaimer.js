import { View, Text, StyleSheet, ScrollView } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Colors from "../utils/Colors";
export default function Disclaimer() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 5,
        padding: 5,
      }}
    >
      <Text
        style={{ color: Colors.tertiary700, fontSize: 10, fontWeight: "900" }}
      >
        Disclaimer:
      </Text>
      <Entypo name="megaphone" size={10} color={"white"} />
      <ScrollView horizontal={true} alwaysBounceHorizontal={true}>
        <View style={styles.disclaimer}>
          <Text
            style={{
              color: Colors.seconary800,
              fontSize: 8,
              fontWeight: "800",
            }}
          >
            This is not OPAY official app, the app was built by a SIWES student,
            Onyuma John at the course of his training...
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  disclaimer: {
    flexDirection: "row",
    marginHorizontal: 3,
    justifyContent: "center",
    alignItems: "center",
  },
});
