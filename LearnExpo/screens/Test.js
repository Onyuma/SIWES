import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useLayoutEffect } from "react";
import {
  useRoute,
  useNavigation,
  useIsFocused,
} from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Card from "../ui/Card";
const Test = () => {
  const { setOptions, navigate, isFocused, goBack } = useNavigation();
  let unreadMessages = [1, 2, 3, 4, 5, , , 6];

  useIsFocused() ? (unreadMessages = []) : undefined;
  useLayoutEffect(() => {
    setOptions({
      contentStyle: { backgroundColor: "white" },
      tabBarBadge: unreadMessages.length,

      tabBarBadgeStyle: { backgroundColor: "#005d70" },
      header: () => (
        <View>
          <LinearGradient
            colors={["#33ca9d", "#005d70"]}
            style={{
              justifyContent: "center",
              alignItems: "center",
              padding: 18,
              backgroundColor: "rgba(92, 167, 241, 0.27)",
              height: 200,
            }}
          >
            <ImageBackground
              style={[{ opacity: 0.09 }, StyleSheet.absoluteFillObject]}
              imageStyle={{ alignItems: "flex-end" }}
              resizeMode="repeat"
              source={require("../assets/images/setting.png")}
            />
            <Text
              style={{ fontFamily: "poppin", color: "white", fontSize: 20 }}
            >
              Test
            </Text>
          </LinearGradient>
        </View>
      ),
    });
  });

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,
        // justifyContent: "center",
        // alignItems: "center",
        backgroundColor: "white",
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        position: "relative",
        height: "100%",
        top: -10,
        left: 0,
        zIndex: 1,
      }}
    >
      <Card>
        <Text style={{ color: "white", fontFamily: "poppin-bold" }}>Test</Text>
      </Card>
    </ScrollView>
  );
};

export default Test;
