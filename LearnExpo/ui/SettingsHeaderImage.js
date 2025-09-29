import SettingsCard from "./SettingsCard";
import { ImageBackground, View, Text, StyleSheet } from "react-native";

export const SettingsImage = (
  <View
    style={{ height: 800 }}
    children={
      <>
        <ImageBackground
          source={require("../assets/images/codebg.jpg")}
          resizeMode="cover"
          // imageStyle={{ aspectRatio: 1 }}
          style={[{ opacity: 0.45 }, StyleSheet.absoluteFillObject]}
        />
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
          }}
        >
          <Text
            style={{
              color: "white",
              fontFamily: "play-write",
              fontSize: 15,
              fontWeight: "bold",
            }}
          >
            One App - One Wallet
          </Text>
        </View>
      </>
    }
  />
);
