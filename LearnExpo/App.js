import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { View, StyleSheet, Image, Text } from "react-native";
import GeneralSettings from "./screens/GeneralSettings";
import Settings from "./screens/Settings";
import BottomNavigator from "./BottomNavigator";
import { store } from "./store/redux/store";
import { Provider } from "react-redux";
import LoaderContextProvider from "./store/context/loader_context";
import TransactionContextProvider from "./store/context/transaction_context";
import ExpensesContextProvider from "./store/context/expenses_context";
import BalanceContextProvider from "./store/context/balance_context";

const Stack = createNativeStackNavigator();
const Bottom = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="inverted" />
      <BalanceContextProvider>
        <ExpensesContextProvider>
          <TransactionContextProvider>
            <LoaderContextProvider>
              <Provider store={store}>
                <NavigationContainer>
                  <Stack.Navigator
                    initialRouteName="main"
                    screenOptions={{
                      // headerShown: true,
                      contentStyle: { backgroundColor: "#10172a" },
                      headerTintColor: "white",

                      headerStyle: {
                        backgroundColor: "rgba(92, 167, 241, 0.27)",
                      },
                      headerTitleStyle: {
                        fontFamily: "open-sans",
                        fontSize: 20,
                      },
                    }}
                  >
                    <Stack.Screen
                      name="main"
                      component={BottomNavigator}
                      options={{
                        headerShown: false,
                      }}
                    />
                    {/* <Stack.Screen name="test" component={BottomNavigator} /> */}
                    <Stack.Screen
                      name="settings"
                      component={Settings}
                      options={{
                        headerTitle: "Settings",
                        headerTitleAlign: "center",
                        headerShown: true,
                      }}
                    />
                    <Stack.Screen
                      name="generalSettings"
                      component={GeneralSettings}
                      options={({ route }) => {
                        return {
                          presentation: "formSheet",
                        };
                      }}
                    />
                  </Stack.Navigator>
                </NavigationContainer>
              </Provider>
            </LoaderContextProvider>
          </TransactionContextProvider>
        </ExpensesContextProvider>
      </BalanceContextProvider>
    </>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingVertical: 30,
    paddingHorizontal: 18,
    gap: 10,
  },
});
