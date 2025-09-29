import { View, StyleSheet, Text } from "react-native";
import IntroContainer from "../ui/IntroContainer";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Colors from "../utils/Colors";
export default function IntroCard() {
  return (
    <>
      <View style={styles.introView}>
        <IntroContainer
          title={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 13,
                fontWeight: "500",
              }}
            >
              To Opay
            </Text>
          }
          icon={
            <FontAwesome name="user" color={Colors.secondary900} size={18} />
          }
        />
        <IntroContainer
          title={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 13,
                fontWeight: "500",
              }}
            >
              To Bank
            </Text>
          }
          icon={
            <FontAwesome name="bank" color={Colors.secondary900} size={18} />
          }
        />
        <IntroContainer
          title={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 13,
                fontWeight: "500",
              }}
            >
              Withdraw
            </Text>
          }
          icon={
            <FontAwesome name="send" color={Colors.secondary900} size={18} />
          }
        />
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  introView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.tertiary200,
    borderRadius: 12,
    padding: 15,
  },
});
