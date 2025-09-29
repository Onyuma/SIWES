import { View, Text, StyleSheet, ScrollView } from "react-native";
import SettingsHeader from "../ui/SettingsHeader";
import SettingsCard from "../ui/SettingsCard";
import SettingsItem from "../ui/SettingsItem";
import SettingsStatus from "../ui/SettingsAccountStatus";
import Colors from "../utils/Colors";
import SpecialCard from "../components/SpecialCard";
import { useRoute } from "@react-navigation/native";
import { SettingsData1 } from "../utils/SettingsData";
import StatusBadge from "../ui/StatusBadge";

const Settings = () => {
  return (
    <View style={styles.main}>
      {/* <SettingsHeader /> */}
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ gap: 15 }}>
          <SettingsCard
            children={SettingsData1.map((setting, index) => (
              <SettingsItem
                action={setting.action}
                icon={setting.icon}
                title={setting.title}
                key={index}
              />
            ))}
          />
          <SettingsCard
            children={
              <>
                <SettingsStatus
                  icon="construct"
                  title="Account Status"
                  status={<StatusBadge />}
                />
              </>
            }
          />
          <SettingsCard
            children={
              <>
                <SettingsItem icon="gift" title="Gift Rewards" />
                <SettingsItem icon="analytics" title="Analytics" />
                <SettingsItem icon="cog-sharp" title="General Settings" />
              </>
            }
          />
          <SpecialCard />
          {/* <LinearGradient
        style={{ padding: 30, borderRadius: 5 }}
        colors={["orange", "red"]}
      >
        <Text>Hie</Text>
      </LinearGradient> */}
          <SettingsCard
            children={
              <>
                <SettingsItem icon="globe-outline" title="Network Setting" />
                <SettingsItem icon="exit" title="Logout Account" />
                <SettingsItem icon="power" title="Close Account" />
              </>
            }
          />
          <SpecialCard />
        </ScrollView>
      </View>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 15,
  },
});
