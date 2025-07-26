import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Import screens
import HomeScreen from "./screens/main/HomeScreen";
// import ImunisasiScreen from "./screens/main/ImunisasiScreen";
// import ProfileScreen from "./screens/main/ProfileScreen";

const Tab = createBottomTabNavigator();

const AppTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#1976D2",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: 60,
          paddingBottom: 5,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: string = "home";

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Imunisasi") iconName = "medkit";
          else if (route.name === "Profil") iconName = "person-circle";

          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name='Home' component={HomeScreen} />
      {/* <Tab.Screen name='Imunisasi' component={ImunisasiScreen} />
      <Tab.Screen name='Profil' component={ProfileScreen} /> */}
    </Tab.Navigator>
  );
};

export default AppTabs;
