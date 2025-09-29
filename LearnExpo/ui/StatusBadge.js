import { View, Text, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useBalance } from "../store/context/balance_context";
import Colors from "../utils/Colors";
import { useEffect, useRef } from "react";

const StatusBadge = () => {
  const { accountStatus } = useBalance();
  const ani = useRef(new Animated.Value(0)).current;
  const fadeIn = () => {
    // Animated.timing(ani, {
    //   toValue: 130,
    //   duration: 150,
    //   useNativeDriver: true,
    // }).start();
    Animated.spring(ani, {
      toValue: 1,
      useNativeDriver: true,
      speed: 0.3,
    }).start();
  };
  //   const interpolation = ani.interpolate({
  //     inputRange: [0, 1],
  //     outputRange: ["0deg", "360deg"],
  //   });
  useEffect(() => fadeIn, [ani]);
  let statusBg;
  let iconName;
  if (accountStatus === "Active") {
    statusBg = Colors.secondary900;
    iconName = "earth-sharp";
  } else if (accountStatus === "Block") {
    statusBg = "red";
    iconName = "lock-closed-sharp";
  } else {
    statusBg = Colors.tertiary800;
    iconName = "earth-sharp";
  }

  return (
    <Animated.View
      style={{
        flexDirection: "row",
        paddingHorizontal: 7,
        paddingVertical: 2,
        borderRadius: 50,
        gap: 4,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: statusBg,
        opacity: ani,
      }}
    >
      <Ionicons name={iconName} size={12} color="white" />
      <Animated.Text
        style={{
          color: "white",
          fontWeight: "bold",
          fontSize: 12,
        }}
      >
        {accountStatus}
      </Animated.Text>
    </Animated.View>
  );
};

export default StatusBadge;
