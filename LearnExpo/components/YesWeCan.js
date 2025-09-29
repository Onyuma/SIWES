import { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  Modal,
  Pressable,
  Button,
} from "react-native";
export default function YesWeCan() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.yesText}>Yes!</Text>
          <Text style={styles.weCareText}>We Care</Text>
          <View style={styles.curvedLine} />
        </View>
        <View style={styles.brandContainer}>
          <Text style={styles.officialProviderText}>Vote for Onyuma John</Text>
          <View style={styles.logoRow}>
            <Image
              source={require("../assets/favicon.png")}
              style={styles.logo}
            />
            <Image
              source={require("../assets/favicon.png")}
              style={styles.logo}
            />
            <Image
              source={require("../assets/favicon.png")}
              style={styles.logo}
            />
            <Image
              source={require("../assets/favicon.png")}
              style={styles.logo}
            />
            <Image
              source={require("../assets/favicon.png")}
              style={styles.logo}
            />
          </View>
        </View>
        <Image
          source={require("../assets/photo.png")}
          style={styles.mainImage}
          resizeMode="cover"
        />
      </View>
    </SafeAreaView>
  );
}

function App() {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <Pressable
          style={styles.centeredView}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalView}>
            <YesWeCan />
            <View style={styles.buttonContainer}>
              <Button
                title="Hide Modal"
                onPress={() => setModalVisible(!modalVisible)}
              />
            </View>
          </View>
        </Pressable>
      </Modal>
      <Button title="Yes! We Care" onPress={() => setModalVisible(true)} />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    // backgroundColor: "#fff",
  },
  container: {
    // flex: 1,
    backgroundColor: "#f3f4f6",
    borderRadius: 16,
    margin: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  headerContainer: {
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    marginBottom: 20,
  },
  yesText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0057b7",
  },
  weCareText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0057b7",
    marginLeft: 5,
  },
  curvedLine: {
    width: 60,
    height: 10,
    backgroundColor: "transparent",
    borderBottomWidth: 2,
    borderBottomColor: "#28a745",
    borderRadius: 50,
    transform: [{ rotate: "-10deg" }],
    marginTop: 10,
    marginLeft: -20,
  },
  brandContainer: {
    alignSelf: "flex-start",
  },
  officialProviderText: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 10,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 50,
    height: 20,
    resizeMode: "contain",
    tintColor: "#28a745",
  },
  mainImage: {
    width: "100%",
    height: "auto",
    aspectRatio: 1,
    marginTop: 20,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
