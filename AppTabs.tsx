import React from "react";
import { View, TouchableOpacity } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Screens

import HomeScreen from "./screens/main/HomeScreen";
import ArtikelScreen from "./screens/main/ArtikelScreen";
import KomunitasScreen from "./screens/main/KomunitasScreen";
import ProfilScreen from "./screens/main/ProfilScreen";

const Tab = createBottomTabNavigator();

// Komponen kosong sementara untuk tab tambahan
const EmptyScreen = () => <View style={{ flex: 1, backgroundColor: "#fff" }} />;

const AppTabs = () => {
  const insets = useSafeAreaInsets();

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: "#1976D2",
          tabBarInactiveTintColor: "gray",
          tabBarIconStyle: {
            justifyContent: "center",
            alignItems: "center",
            marginTop: 5,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            marginBottom: 5,
          },
          tabBarStyle: {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            backgroundColor: "#fff",
            height: 30 + insets.bottom,
            position: "absolute",
            left: 0,
            right: 0,
            elevation: 8,
            overflow: "hidden",
          },
          tabBarButton: (props) => {
            if (!props) return null;

            const {
              onPress,
              onLongPress,
              accessibilityState,
              accessibilityLabel,
              children,
              style,
              testID,
            } = props;

            return (
              <TouchableOpacity
                onPress={onPress}
                accessibilityState={accessibilityState}
                accessibilityLabel={accessibilityLabel}
                testID={testID}
                activeOpacity={0.7}
                style={style}>
                {children}
              </TouchableOpacity>
            );
          },
          tabBarIcon: ({ color, size }) => {
            let iconName: string = "home";
            switch (route.name) {
              case "Home":
                iconName = "home";
                break;
              case "Artikel":
                iconName = "book";
                break;
              case "Komunitas":
                iconName = "chatbubbles";
                break;
              case "Profil":
                iconName = "person";
                break;
            }
            return <Ionicons name={iconName as any} size={20} color={color} />;
          },
        })}>
        <Tab.Screen
          name='Home'
          component={HomeScreen}
          options={{ tabBarLabel: "Beranda" }}
        />
        <Tab.Screen
          name='Artikel'
          component={ArtikelScreen}
          options={{ tabBarLabel: "Artikel" }}
        />
        <Tab.Screen
          name='Komunitas'
          component={KomunitasScreen}
          options={{ tabBarLabel: "Komunitas" }}
        />
        <Tab.Screen
          name='Profil'
          component={ProfilScreen}
          options={{ tabBarLabel: "Profil" }}
        />
      </Tab.Navigator>

      {/* View tambahan di bawah tab bar */}
      <View
        style={{
          height: insets.bottom,
          backgroundColor: "#000",
        }}
      />
    </>
  );
};

export default AppTabs;
