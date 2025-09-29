import { StyleSheet, View, Text, ScrollView } from "react-native";
import Foundation from "@expo/vector-icons/Foundation";
import Colors from "../utils/Colors";

export default function NotificationCard() {
  return (
    <View style={styles.notificationView}>
      <View
        style={{
          flex: 0.2,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Foundation name="mail" size={50} color={"white"} />
      </View>
      <View
        style={{
          flex: 1,
          justifyContent: "flex-start",
          alignItems: "flex-start",
        }}
      >
        <View style={{ padding: 10 }}>
          <Text
            style={{
              color: "white",
              fontSize: 15,
              // fontWeight: "700",
              fontFamily: "poppin-bold",
            }}
          >
            Take Control, Stay Informed
          </Text>
          <Text
            style={{
              color: Colors.tertiary800,
              fontSize: 11,
              fontWeight: "500",
              fontFamily: "poppin",
            }}
          >
            Add your email, get the latest from Opay
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  notificationView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    padding: 14,
    alignItems: "center",
    backgroundColor: Colors.tertiary200,

    borderRadius: 12,
  },
});
