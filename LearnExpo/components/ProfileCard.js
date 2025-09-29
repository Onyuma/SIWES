import { View, StyleSheet, Text, Pressable, Alert } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import { useContext } from "react";

export default function ProfileCard() {
  const navigation = useNavigation();

  // options={({navigation})=>{navigation.toggleDrawer()}}
  const userDetails = {
    userName: "John",
    accountStatus: "Active",
  };
  return (
    <>
      <View style={styles.profileView}>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
            gap: 13,
          }}
        >
          <Pressable
            onPress={() => {
              return navigation.toggleDrawer();
              /* TODO: configure drawer navigator here*/
            }}
          >
            <FontAwesome name="user-circle" size={30} color="white" />
          </Pressable>
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontFamily: "poppin-bold",
            }}
          >
            {`Hi, ${userDetails.userName}`}
          </Text>
        </View>
        <View
          style={{
            flex: 0.6,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <FontAwesome5 name="headset" size={20} color="white" />
          <AntDesign name="scan" size={20} color="white" />
          <Pressable
            onPress={() => {
              //TODO: all a new route navigator here
            }}
          >
            <MaterialIcons
              name="notifications-active"
              size={20}
              color="white"
            />
          </Pressable>
        </View>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  profileView: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    padding: 10,
  },
});
