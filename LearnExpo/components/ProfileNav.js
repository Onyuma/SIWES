import {
  View,
  StyleSheet,
  Modal,
  ImageBackground,
  Pressable,
  Text,
  useWindowDimensions,
  ScrollView,
  Dimensions,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import ProfileContainer from "../ui/ProfileContainer";
import Ionicons from "@expo/vector-icons/Ionicons";
import Colors from "../utils/Colors";
import { useBalance } from "../store/context/balance_context";
import StatusBadge from "../ui/StatusBadge";

const ProfileNav = ({ navigation }) => {
  const { height, width } = useWindowDimensions();
  const { accountStatus, activateAccount, deactivateAccount } = useBalance();
  const profileDetails = (
    <>
      <LinearGradient
        colors={["#1c2230", "#1c2230"]}
        style={{
          flex: width > 360 ? 1 : 0.7,
          borderRadius: 5,
          justifyContent: "space-evenly",
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <ImageBackground
          source={require("../assets/images/opaylogo.png")}
          resizeMode="contain"
          style={{ height: "100%", width: "100%" }}
        />
      </LinearGradient>
      <View
        style={{
          backgroundColor: "#1c2230",
          flex: width > 360 ? 1 : 1.5,
          borderRadius: 5,
          padding: 15,
          gap: 10,
        }}
      >
        <ProfileContainer
          profileDetail="Full Name"
          profileValue={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 11,
                fontFamily: "play-write",
              }}
            >
              Onyuma John
            </Text>
          }
        />
        <ProfileContainer
          profileDetail="Mobile Number"
          profileValue={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 11,
                fontFamily: "play-write",
              }}
            >
              09060314292
            </Text>
          }
        />
        <ProfileContainer
          profileDetail="Gender"
          profileValue={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 11,
                fontFamily: "play-write",
              }}
            >
              Male
            </Text>
          }
        />
        <ProfileContainer
          profileDetail="Email Address"
          profileValue={
            <Text
              style={{
                color: Colors.tertiary800,
                fontSize: 11,
                fontFamily: "play-write",
              }}
            >
              john***@gmail.com
            </Text>
          }
        />
        <ProfileContainer
          profileDetail="Account Status"
          profileValue={
            <Pressable
              onPress={() => {
                if (accountStatus === "Block") {
                  activateAccount();
                } else if (accountStatus === "Normal") {
                  activateAccount();
                } else {
                  deactivateAccount();
                }
              }}
            >
              <StatusBadge />
            </Pressable>
          }
        />
      </View>
    </>
  );
  return (
    <LinearGradient colors={["#2A3D45", "#10172a"]} style={styles.profile}>
      <ImageBackground
        source={require("../assets/images/codebg.jpg")}
        resizeMode="cover"
        style={{
          flex: 1,

          justifyContent: "flex-end",
        }}
        imageStyle={{ opacity: 0.9 }}
      >
        <Pressable
          style={{ position: "absolute", top: 40, left: 25 }}
          onPress={() => {
            return navigation.toggleDrawer();
            /*TODO: configure drawer navigator here*/
          }}
        >
          <Ionicons name="arrow-back-outline" color="white" size={40} />
        </Pressable>
        <View style={styles.profileContainer}>
          <View
            style={[
              styles.profilePicture,
              { top: -(0.1 * height), left: width <= 360 ? "30%" : "40%" },
            ]}
          >
            <ImageBackground
              source={require("../assets/images/photo.png")}
              style={[{ aspectRatio: 1 }]}
              resizeMode="cover"
            />
          </View>
          {width > 360 ? (
            <View style={{ flexDirection: "row", marginTop: 5 }}>
              {profileDetails}
            </View>
          ) : (
            <>
              {profileDetails}
              {/* <View
                  style={{
                    backgroundColor: "#1c2230",
                    borderRadius: 5,
                    padding: 10,
                    flex: 1.5,
                  }}
                >
                  <ImageBackground
                    source={require("../assets/images/opaylogo.png")}
                    resizeMode="contain"
                    style={{ height: "100%", width: "100%" }}
                  />
                </View> */}
            </>
          )}
        </View>
      </ImageBackground>
    </LinearGradient>
  );
};

export default ProfileNav;

const styles = StyleSheet.create({
  profile: {
    flex: 1,
    // width: "80",
    height: "100%",
    justifyContent: "flex-end",
    position: "absolute",
    overflow: "hidden",
  },

  profileContainer: {
    flex: 0.8,
    paddingTop: 80,
    gap: 15,
    paddingHorizontal: 10,
    backgroundColor: "#10172a",
    borderTopRightRadius: "10%",
    borderTopLeftRadius: "10%",
    justifyContent: "space-between",
    alignItems: "stretch",
  },

  profilePicture: {
    justifyContent: "flex-start",
    overflow: "hidden",
    position: "absolute",
    height: 120,
    width: 120,
    borderRadius: 60,
    borderColor: Colors.primary900,
    borderWidth: 2.5,
    elevation: 8,
    shadowColor: "#2A3D45",
  },
});
