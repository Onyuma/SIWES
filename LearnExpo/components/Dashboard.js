import { useContext, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { useNavigation } from "@react-navigation/native";

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ImageBackground,
} from "react-native";
import Colors from "../utils/Colors";
import { LoaderContext } from "../store/context/loader_context";
import { useBalance } from "../store/context/balance_context";
import StatusBadge from "../ui/StatusBadge";
export default function Dashboard({ balance }) {
  const [showBalance, setShowBalance] = useState(false);
  const navigation = useNavigation();
  const { startLoader, stopLoader } = useContext(LoaderContext);
  const { accountStatus } = useBalance();
  return (
    <>
      <View
        style={{
          elevation: 2,
          shadowColor: "white",
          borderRadius: 16,
          backgroundColor: Colors.secondary900,
          overflow: "hidden",
        }}
      >
        <ImageBackground
          style={[{ opacity: 0.15 }, StyleSheet.absoluteFillObject]}
          source={require("../assets/images/money.jpg")}
        />
        <View style={styles.mainBoard}>
          <View
            style={{
              flexDirection: "row",
              marginBottom: 8,
              width: "100%",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 5,
              }}
            >
              <MaterialIcons
                name="verified-user"
                size={15}
                color="rgb(45,45,45)"
              />
              <Text style={styles.textStyle}>Available Balance</Text>
              {accountStatus !== "Block" && (
                <Pressable
                  android_ripple={{ color: "rgb(45,45,45)" }}
                  onPress={() => {
                    setShowBalance((balanceState) => !balanceState);
                    startLoader();
                    setTimeout(() => stopLoader(), 300);
                  }}
                >
                  <Ionicons
                    name={`${showBalance ? "eye-off" : "eye"}`}
                    size={15}
                    color="rgb(45,45,45)"
                  />
                </Pressable>
              )}
            </View>

            <Pressable>
              <Text style={styles.textStyle}>Transaction History &gt;</Text>
            </Pressable>
          </View>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              width: "100%",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {accountStatus === "Block" ? (
              <StatusBadge />
            ) : (
              <View>
                <View
                  style={{
                    flex: 1,
                    flexDirection: "row",
                    alignItems: "center",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 5,
                  }}
                >
                  <FontAwesome6
                    name="naira-sign"
                    size={20}
                    color="rgb(45,45,45)"
                  />

                  {showBalance ? (
                    <Text
                      style={{
                        color: "rgb(45,45,45)",
                        fontWeight: "heavy",
                        fontSize: 20,
                        fontFamily: "poppin-bold",
                      }}
                    >
                      {Number(balance).toFixed(2)}
                    </Text>
                  ) : (
                    <Text
                      style={{
                        color: "rgb(45,45,45)",
                        fontWeight: "800",
                        fontSize: 20,
                      }}
                    >
                      ******
                    </Text>
                  )}
                </View>
              </View>
            )}
            <Pressable
              onPress={() => {
                return navigation.navigate("generalSettings", {
                  title: "Deposit Money",
                });
              }}
              style={{
                backgroundColor: "rgb(45,45,45)",
                justifyContent: "center",
                paddingHorizontal: 13,
                paddingVertical: 8,
                borderRadius: 25,
              }}
            >
              <Text style={styles.btnStyle}> + Add Money</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  btnStyle: {
    color: Colors.secondary900,
    fontWeight: "700",
    fontSize: 11,
  },
  textStyle: {
    color: Colors.tertiary900,
    fontSize: 12,
    fontFamily: "open-sans",
    fontWeight: "black",
  },

  mainBoard: {
    flexDirection: "column",
    justifyContent: "flex-start",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 18,
    shadowColor: "black",
  },
});
