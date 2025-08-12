import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "react-native";
import { customTheme } from "./src/theme/theme";
import { RootStackParamList } from "./types";
import { ArticleDetailScreen } from "./screens/main/ArtikelScreen";

// auth
import Onboarding from "./screens/OnboardingScreen";
import Login from "./screens/auth/LoginScreen";
import Register from "./screens/auth/RegisterScreen";
import LupaPasswordScreen from "./screens/auth/LupaPassword";
import AppTabs from "./AppTabs"; // Tab Navigation utama setelah login
import BottomNavigation from "./navigation/BottomNavigation";

//screens
import JadwalPosyandu from "./screens/main/JadwalPosyandu";
import GrafikTumbuhKembang from "./screens/main/GrafikTumbuhKembang";
import StatusGizi from "./screens/main/StatusGizi";
import RiwayatPelayanan from "./screens/main/RiwayatPelayanan";
import EdukasiStunting from "./screens/main/EdukasiStunting";
import PeringatanStunting from "./screens/main/PeringatanStunting";

import * as SplashScreen from "expo-splash-screen";

const Stack = createNativeStackNavigator<RootStackParamList>();

SplashScreen.preventAutoHideAsync();
export default function App() {
  useEffect(() => {
    setTimeout(async () => {
      await SplashScreen.hideAsync();
    }, 2000); // 2 detik loading
  }, []);
  return (
    <SafeAreaProvider>
      {/* StatusBar global: putih untuk bar sinyal */}
      <StatusBar barStyle='dark-content' backgroundColor='#fff' />
      <PaperProvider theme={customTheme}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName='Onboarding'
            screenOptions={{ headerShown: false }}>
            <Stack.Screen name='Onboarding' component={Onboarding} />
            <Stack.Screen name='Register' component={Register} />
            <Stack.Screen name='Login' component={Login} />
            <Stack.Screen name='LupaPassword' component={LupaPasswordScreen} />
            <Stack.Screen name='AppTabs' component={AppTabs} />
            <Stack.Screen
              name='BottomNavigation'
              component={BottomNavigation}
            />
            {/* Tambahkan screen */}
            <Stack.Screen name='JadwalPosyandu' component={JadwalPosyandu} />
            <Stack.Screen
              name='GrafikTumbuhKembang'
              component={GrafikTumbuhKembang}
            />
            <Stack.Screen name='StatusGizi' component={StatusGizi} />
            <Stack.Screen
              name='RiwayatPelayanan'
              component={RiwayatPelayanan}
            />
            <Stack.Screen name='EdukasiStunting' component={EdukasiStunting} />
            <Stack.Screen
              name='PeringatanStunting'
              component={PeringatanStunting}
            />
            {/* Artikel & Detail */}
            <Stack.Screen
              name='ArticleDetail'
              component={ArticleDetailScreen}
            />
            {/* Menu App */}
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
