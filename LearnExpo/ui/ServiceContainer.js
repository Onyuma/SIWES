import { View, Text, Pressable } from "react-native";

import IconContainer from "./IconContainer";

export default function ServiceContainer({ icon, title, onPress }) {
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
      <Pressable onPress={onPress}>
        <IconContainer
          icon={icon}
          containerStyle={{
            flexDirection: "column",
            backgroundColor: "black",
            justifyContent: "center",
            alignItems: "center",
            width: 45,
            height: 45,
            borderRadius: "50%",
          }}
        />
      </Pressable>

      {title}
    </View>
  );
}
