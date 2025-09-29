import { View, StyleSheet, ScrollView, Alert } from "react-native";
import Dashboard from "../components/Dashboard";
import IntroCard from "../components/IntroCard";
import SpecialCard from "../components/SpecialCard";
import ProfileCard from "../components/ProfileCard";
import ServiceCard from "../components/ServiceCard";
import NotificationCard from "../components/NotificationCard";
import Disclaimer from "../components/Disclaimer";
import { useFonts } from "expo-font";
import AppLoading from "expo-app-loading";
import { useBalance } from "../store/context/balance_context";
function Main() {
  const { balance } = useBalance();
  const [fontLoaded] = useFonts({
    "open-sans-light": require("../assets/fonts/OpenSans-Light.ttf"),
    "open-sans": require("../assets/fonts/OpenSans-Regular.ttf"),
    "play-write": require("../assets/fonts/PlaywriteES-Regular.ttf"),
    "play-write-light": require("../assets/fonts/PlaywriteES-Light.ttf"),
    poppin: require("../assets/fonts/Poppins-Regular.ttf"),
    "poppin-bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "poppin-extraBold": require("../assets/fonts/Poppins-ExtraBold.ttf"),
    "poppin-medium": require("../assets/fonts/Poppins-Medium.ttf"),
  });

  if (fontLoaded) {
    return (
      <View style={styles.main}>
        <ProfileCard />
        <Dashboard balance={balance} />
        <Disclaimer />
        <View
          style={{
            flex: 1,
            alignItems: "stretch",
          }}
        >
          <ScrollView
            alwaysBounceVertical={true}
            overScrollMode="always"
            scrollsToTop={false}
          >
            <View
              style={{
                flex: 1,
                flexDirection: "column",
                justifyContent: "space-evenly",
                gap: 10,
              }}
            >
              <IntroCard />
              <NotificationCard />
              <ServiceCard />
              <SpecialCard />
              <SpecialCard />
              <SpecialCard />
              <SpecialCard />
            </View>
          </ScrollView>
        </View>
      </View>
    );
  } else {
    return <AppLoading />;
  }
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 30,
    gap: 10,
  },
});

export default Main;
