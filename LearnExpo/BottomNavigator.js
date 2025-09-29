import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";

import Main from "./screens/Main";
import Test from "./screens/Test";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "react-native";
import DrawerNavigator from "./DrawerNavigator";
import Settings from "./screens/Settings";

const Bottom = createBottomTabNavigator();

function Navigator() {
  return (
    <Bottom.Navigator
      screenOptions={{
        // headerShown: false,
        tabBarLabelStyle: {
          fontFamily: "poppin-bold",
          fontSize: 12,
        },
        tabBarBackground: () => (
          <View style={{ backgroundColor: "#ffff", flex: 1, width: "100%" }} />
        ),
        sceneStyle: { backgroundColor: null },
      }}
    >
      <Bottom.Screen
        name="main"
        component={DrawerNavigator}
        options={({ theme }) => ({
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name="home-sharp" size={size} color={color} />
          ),
        })}
      />
      <Bottom.Screen
        name="settings"
        component={Settings}
        options={{
          title: "Settings",
          headerTintColor: "white",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "rgba(92, 167, 241, 0.27)" },

          headerTitleStyle: {
            fontFamily: "open-sans",
            fontSize: 20,
          },
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name="settings-sharp" size={size} color={color} />
          ),
        }}
      />
    </Bottom.Navigator>
  );
}
export default function BottomNavigator() {
  return <Navigator />;
}
