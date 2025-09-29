import { View, Text } from "react-native";
const TransactionDetails = ({ description, value }) => {
  return (
    <View
      style={{
        backgroundColor: "#96927b15",
        flexDirection: "row",
        paddingHorizontal: 20,
        paddingVertical: 5,
        justifyContent: "space-between",
      }}
    >
      <Text style={{ fontFamily: "poppin", fontSize: 15 }}>{description}</Text>
      <Text style={{ fontFamily: "poppin", fontSize: 15 }}>{value}</Text>
    </View>
  );
};

export default TransactionDetails;
