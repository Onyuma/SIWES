import { StyleSheet, View, Text, ScrollView } from "react-native";
import Foundation from "@expo/vector-icons/Foundation";
import Colors from "../utils/Colors";

export default function SpecialCard() {
  return (
    <View style={styles.specialView}>
      <View
        style={{
          flex: 0.2,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Foundation name="megaphone" size={50} color={"white"} />
      </View>
      <View
        style={{
          flex: 1,
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <View
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "900",
            }}
          >
            Special Updates
          </Text>
          <Text
            style={{
              color: "#ccc",
              fontSize: 11,
              fontWeight: "500",
              fontFamily: "play-write",
            }}
          >
            Buy Airtime, Get up to 6% cashback
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  specialView: {
    flexDirection: "row-reverse",
    justifyContent: "center",
    padding: 14,
    alignItems: "center",
    backgroundColor: Colors.tertiary200,

    borderRadius: 12,
    flex: 0.7,
  },
});
