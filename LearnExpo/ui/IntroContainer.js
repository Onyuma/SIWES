import { View, Text } from "react-native";

import IconContainer from "./IconContainer";

export default function IntroContainer({ icon, title }) {
  return (
    <View
      style={{
        flex: 1,
        gap: 5,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <IconContainer
        icon={icon}
        containerStyle={{
          flexDirection: "column",
          backgroundColor: "black",
          justifyContent: "center",
          alignItems: "center",
          width: 40,
          height: 40,
          borderRadius: 10,
        }}
      />

      {title}
    </View>
  );
}
