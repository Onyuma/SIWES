import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  ScrollView,
  Button,
} from "react-native";
import { useLayoutEffect, useState, useContext } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Card from "../ui/Card";
import InputCard from "../components/InputCard";
import Colors from "../utils/Colors";
import { LoaderContext } from "../store/context/loader_context";
import { TransactionContext } from "../store/context/transaction_context";
import {
  updateAccountStatus,
  updateEmailAddress,
  updateMobileNumber,
} from "../store/redux/user";
import { useExpense } from "../store/context/expenses_context";
import { useDispatch } from "react-redux";
import { useBalance } from "../store/context/balance_context";

const GeneralSettings = () => {
  const { balance, deposit, withdraw, deactivateAccount } = useBalance();
  const [input, setInput] = useState(0);
  const { params } = useRoute();
  const { setOptions, navigate } = useNavigation();
  const { startLoader, stopLoader } = useContext(LoaderContext);
  const { startTransactionCard, stopTransactionCard } =
    useContext(TransactionContext);

  const dispatch = useDispatch();
  useLayoutEffect(() => {
    setOptions({
      contentStyle: { backgroundColor: "white" },

      header: () => (
        <View>
          <LinearGradient
            colors={["#33ca9d", "#005d70"]}
            style={{
              justifyContent: "center",
              alignItems: "center",
              padding: 18,
              backgroundColor: "rgba(92, 167, 241, 0.27)",
              height: 200,
            }}
          >
            <ImageBackground
              style={[{ opacity: 0.09 }, StyleSheet.absoluteFillObject]}
              imageStyle={{ alignItems: "flex-end" }}
              resizeMode="repeat"
              source={require("../assets/images/setting.png")}
            />
            <Text
              style={{ fontFamily: "poppin", color: "white", fontSize: 20 }}
            >
              {params.title}
            </Text>
          </LinearGradient>
        </View>
      ),
    });
    if (params.title == "Close Account") {
      deactivateAccount();
      navigate("main");
    }
  });

  function onChangeText(value) {
    setInput(+value);
  }

  const { expenses, createExpense, deleteExpense, updateExpense } =
    useExpense();

  // console.log(expenses);
  async function handleTransaction() {
    startLoader();
    // dispatch(updateMobileNumber({ mobileNumber: balance }));
    try {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      deposit(input);
      startTransactionCard(balance, "success");
      navigate("main");
    } catch (error) {
      startTransactionCard(balance, "fail");
    } finally {
      stopLoader();
    }
  }
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        flex: 1,

        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        position: "relative",
        height: "100%",
        top: -10,
        left: 0,
        zIndex: 1,
      }}
      contentContainerStyle={{
        justifyContent: "center",

        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <Card>
        <Text style={{ color: "white", fontFamily: "poppin-bold" }}>
          {params.title}
        </Text>
        <InputCard onChangeText={onChangeText} />
        <Button
          title="Add Money"
          color={Colors.tertiary900}
          onPress={() => {
            createExpense({
              description: "Onyuma John",
              amount: 45.5,
              date: "2025-10-20",
            });
            handleTransaction();
          }}
        />
      </Card>
    </ScrollView>
  );
};

export default GeneralSettings;
