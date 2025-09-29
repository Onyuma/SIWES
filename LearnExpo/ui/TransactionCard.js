import {
  Text,
  View,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from "react-native";
import { TransactionContext } from "../store/context/transaction_context";
import { useContext } from "react";
import { FontAwesome, Entypo } from "@expo/vector-icons";
import TransactionDetails from "./TransactionDetails";
const TransactionCard = () => {
  const { stopTransactionCard, amount, transactionStatus } =
    useContext(TransactionContext);
  const status = transactionStatus !== "fail";
  const iconColor = status ? "#168b72ff" : "#d00000";
  const iconBg = status ? "#76ecd3ff" : "rgba(253, 1, 1, 0.35)";
  const icon = status ? "thumbs-up" : "thumbs-down";
  return (
    <Pressable
      style={styles.overlay}
      onPress={(e) => {
        {
          status && stopTransactionCard();
        }
      }}
    >
      <View style={[styles.container, { height: 340, width: 320 }]}>
        {/* <View style={{ position: "absolute", right: 25, top: 20 }}>
          <Pressable>
            <Entypo name="cross" size={30} color={"gray"} />
          </Pressable>
        </View> */}
        <View
          style={{
            gap: 5,
            padding: 15,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: iconBg,
              justifyContent: "center",
              alignItems: "center",
              padding: 14,
              borderRadius: "50%",
              height: 100,
              width: 100,
            }}
          >
            <FontAwesome name={icon} color={iconColor} size={60} />
          </View>
          <Text style={{ color: "black", fontSize: 20, fontFamily: "poppin" }}>
            {status ? "Transaction Successful" : "Transaction Failed"}
          </Text>
        </View>
        {status ? (
          <View style={{ flex: 1, justifyContent: "flex-start" }}>
            <TransactionDetails
              description="Amount"
              value={`N${amount.toFixed(2)}`}
            />
            <TransactionDetails
              description="Fee"
              value={`N${Number(0).toFixed(2)}`}
            />
            <TransactionDetails
              description="Date"
              value={new Date().toDateString()}
            />
          </View>
        ) : (
          <View
            style={{
              // backgroundColor: "red",
              justifyContent: "center",
              paddingHorizontal: 30,
            }}
          >
            <Pressable
              style={{
                padding: 10,
                borderRadius: 50,
                backgroundColor: "#d00000",
                justifyContent: "center",
                alignItems: "center",
              }}
              onPress={() => stopTransactionCard()}
            >
              <Text
                style={{ fontFamily: "poppin", fontSize: 15, color: "white" }}
              >
                Try Again
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </Pressable>
  );
};

export default TransactionCard;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  container: {
    justifyContent: "center",
    backgroundColor: "white", // "#10172a"
    borderRadius: 20,
    gap: 5,
  },
});
