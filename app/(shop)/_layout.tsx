import { FontAwesome } from "@expo/vector-icons";
import Entypo from '@expo/vector-icons/Entypo';
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabsLayout() {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#07BEB8",
          tabBarInactiveTintColor: "gray",
          tabBarLabelStyle: { fontSize: 16, fontWeight: 700 },
          tabBarStyle: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingTop: 10,
          },
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Shop",
            tabBarIcon: ({ size, color }) => {
              return <Entypo name="shop" size={size} color={color} />;
            },
          }}
        />
        <Tabs.Screen
          name="orders"
          options={{
            title: "Order",
            tabBarIcon: ({ size, color }) => {
              return <FontAwesome name="shopping-cart" size={size} color={color} />
            }
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});
