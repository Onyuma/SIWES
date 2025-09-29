import { View, Image, Modal } from "react-native";
export default function Modal({ showModal, setShowModal }) {
  return (
    <Modal visible={showModal} transparent={true} animationType="slide">
      <View
        style={{
          flex: 1,

          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#10172a",
        }}
        onTouchStart={setShowModal}
      >
        <View
          style={{
            padding: 20,
            justifyContent: "center",
            alignContent: "flex-start",
            backgroundColor: "white",
            borderRadius: 30,
          }}
        >
          <Image
            source={require("../assets/gymlogo.png")}
            style={{ width: 280, height: 300 }}
          />
        </View>
      </View>
    </Modal>
  );
}
