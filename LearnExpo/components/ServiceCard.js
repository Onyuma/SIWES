import {
  View,
  StyleSheet,
  Text,
  Modal,
  FlatList,
  Pressable,
  Image,
  ImageBackground,
} from "react-native";

import { useEffect, useState } from "react";
import MaterialDesignIcons from "@expo/vector-icons/MaterialIcons";
import ServiceContainer from "../ui/ServiceContainer";
import Colors from "../utils/Colors";

export default function ServiceCard() {
  const [showModal, setShowModal] = useState(false);
  const [services, setServices] = useState([
    { iconName: "assignment-add", serviceTitle: "Airtime" },
    { iconName: "ballot", serviceTitle: "Data" },
    { iconName: "ballot-recount", serviceTitle: "Betting" },
    { iconName: "bag-checked", serviceTitle: "TV" },
    { iconName: "bag-personal-plus", serviceTitle: "Safebox" },
    { iconName: "bank-minus", serviceTitle: "Loan" },
    { iconName: "bag-personal-outline", serviceTitle: "Spin & Win" },
    { iconName: "assured-workload", serviceTitle: "More" },
  ]);

  return (
    <>
      <View style={styles.serviceView}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-evenly",
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  Airtime
                </Text>
              }
              icon={
                <MaterialDesignIcons
                  name="phone-android"
                  color="white"
                  size={22}
                />
              }
            />
            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  Data
                </Text>
              }
              icon={
                <MaterialDesignIcons
                  name="data-usage"
                  color="white"
                  size={22}
                />
              }
            />
            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  Betting
                </Text>
              }
              icon={
                <MaterialDesignIcons name="balance" color="white" size={22} />
              }
            />

            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  TV
                </Text>
              }
              icon={<MaterialDesignIcons name="tv" color="white" size={22} />}
            />
          </View>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-evenly",
              alignItems: "center",
            }}
          >
            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  Safebox
                </Text>
              }
              icon={
                <MaterialDesignIcons name="savings" color="white" size={22} />
              }
            />
            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  Loan
                </Text>
              }
              icon={
                <MaterialDesignIcons name="money" color="white" size={22} />
              }
            />
            <ServiceContainer
              title={
                <Text
                  style={{ color: "white", fontSize: 11, fontWeight: "500" }}
                >
                  Invitation
                </Text>
              }
              icon={
                <MaterialDesignIcons
                  name="insert-invitation"
                  color="white"
                  size={22}
                />
              }
            />

            <ServiceContainer
              onPress={() => {
                setShowModal(true);
              }}
              title={
                <Text
                  style={{
                    color: "white",
                    fontSize: 12,
                    fontWeight: "500",
                  }}
                >
                  More
                </Text>
              }
              icon={<MaterialDesignIcons name="more" color="white" size={22} />}
            />

            <Modal visible={showModal} transparent={true} animationType="slide">
              <View
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "stretch",
                }}
                // onTouchStart={() => setShowModal(false)}
              >
                <View
                  style={{
                    padding: 20,
                    margin: 15,
                    height: 300,
                    justifyContent: "center",
                    alignContent: "center",
                    backgroundColor: "white",
                    borderRadius: 20,
                    position: "relative",
                  }}
                >
                  <Pressable
                    onPress={setShowModal.bind(this, false)}
                    style={{ position: "absolute", bottom: -70, left: "50%" }}
                  >
                    <MaterialDesignIcons
                      name="cancel"
                      size={60}
                      color="white"
                    />
                  </Pressable>

                  {/* <Image
                    source={require("../assets/photo.png")}
                    resizeMode="center"
                  /> */}

                  {/* <FlatList
                    data={services}
                    keyExtractor={(serviceData) => serviceData.serviceTitle}
                    renderItem={(service) => {
                      return (
                        <View
                          style={{
                            flex: 1,
                            flexDirection: "row",
                            backgroundColor: "#10172a",
                            borderRadius: 5,
                            margin: 5,
                            justifyContent: "center",
                            alignItems: "stretch",
                          }}
                        >
                          <Pressable
                            style={{
                              flex: 1,
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                            android_ripple={{ color: "#10779a" }}
                          >
                            <Text
                              style={{
                                color: "white",
                                fontWeight: "800",
                                padding: 10,
                              }}
                            >
                              {service.item.serviceTitle}
                            </Text>
                          </Pressable>
                        </View>
                      );
                    }}
                  /> */}
                </View>
              </View>
            </Modal>
          </View>
        </View>
      </View>
    </>
  );
}
const styles = StyleSheet.create({
  serviceView: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: Colors.tertiary200,
    borderRadius: 12,
  },
});
