import { NavigationContainer } from "@react-navigation/native";
import {
  createDrawerNavigator,
  DrawerToggleButton,
} from "@react-navigation/drawer";
import Main from "./screens/Main";
import Settings from "./screens/Settings";
import GeneralSettings from "./screens/GeneralSettings";
import ProfileNav from "./components/ProfileNav";
import BottomNavigator from "./BottomNavigator";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={({ navigation }) => <ProfileNav navigation={navigation} />}
      screenOptions={{
        headerShown: false,
        drawerType: "slide",
        drawerStyle: { width: 300 },

        sceneStyle: { backgroundColor: null },
      }}
    >
      <Drawer.Screen name="main" component={Main} />
    </Drawer.Navigator>
  );
}
