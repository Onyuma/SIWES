import { View, Text } from "react-native";
import Colors from "../utils/Colors";
const ProfileContainer = ({ profileDetail, profileValue }) => {
  return (
    <View
      style={{
        flexDirection: "row",
      }}
    >
      <View style={{ flex: 1, alignItems: "flex-start" }}>
        <Text
          style={{
            color: Colors.tertiary800,
            fontSize: 13,
            fontWeight: "900",
            fontFamily: "open-sans-light",
          }}
        >
          {profileDetail}
        </Text>
      </View>
      <View
        style={{ flex: 1, alignItems: "flex-end", justifyContent: "center" }}
      >
        {profileValue}
      </View>
    </View>
  );
};

export default ProfileContainer;
