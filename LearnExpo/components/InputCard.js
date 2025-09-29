import {
  View,
  TextInput,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";

const InputCard = ({ onChangeText }) => {
  return (
    <ScrollView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="position">
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            keyboardType="phone-pad"
            onChangeText={onChangeText}
          />
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};
export default InputCard;

const styles = StyleSheet.create({
  container: {
    padding: 8,
  },
  input: {
    backgroundColor: "white",
    width: 200,
  },
});
