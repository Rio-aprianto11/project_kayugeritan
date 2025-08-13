import React, { useEffect, useCallback, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from "react-native-safe-area-context";
import { StatusBar, View } from "react-native";
import { customTheme } from "./src/theme/theme";
import { RootStackParamList } from "./types";
import { ArticleDetailScreen } from "./screens/main/ArtikelScreen";

import Onboarding from "./screens/OnboardingScreen";
import Login from "./screens/auth/LoginScreen";
import Register from "./screens/auth/RegisterScreen";
import LupaPasswordScreen from "./screens/auth/LupaPassword";
import AppTabs from "./AppTabs";
import BottomNavigation from "./navigation/BottomNavigation";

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
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // Simulasi load data/font/theme jika perlu
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppReady(true);
      }
    };

    prepareApp();
    // Force hide status bar di seluruh app
    StatusBar.setHidden(true, "fade");
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appReady) {
      await SplashScreen.hideAsync();
    }
  }, [appReady]);

  if (!appReady) {
    return null; // Biarkan splash tetap tampil
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StatusBar
        hidden
        barStyle='light-content'
        backgroundColor='transparent'
        translucent={false}
      />
      <View style={{ flex: 1, paddingTop: 0 }}>
        <PaperProvider theme={customTheme}>
          <NavigationContainer onReady={onLayoutRootView}>
            <Stack.Navigator
              initialRouteName='Onboarding'
              screenOptions={{ headerShown: false }}>
              <Stack.Screen name='Onboarding' component={Onboarding} />
              <Stack.Screen name='Register' component={Register} />
              <Stack.Screen name='Login' component={Login} />
              <Stack.Screen
                name='LupaPassword'
                component={LupaPasswordScreen}
              />
              <Stack.Screen name='AppTabs' component={AppTabs} />
              <Stack.Screen
                name='BottomNavigation'
                component={BottomNavigation}
              />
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
              <Stack.Screen
                name='EdukasiStunting'
                component={EdukasiStunting}
              />
              <Stack.Screen
                name='PeringatanStunting'
                component={PeringatanStunting}
              />
              <Stack.Screen
                name='ArticleDetail'
                component={ArticleDetailScreen}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </PaperProvider>
      </View>
    </SafeAreaProvider>
  );
}
