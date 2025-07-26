import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";
import { customTheme } from "./src/theme/theme";
import { RootStackParamList } from "./types";

import Onboarding from "./screens/OnboardingScreen";
import Login from "./screens/auth/LoginScreen";
import Register from "./screens/auth/RegisterScreen";
import LupaPasswordScreen from "./screens/auth/LupaPassword";

// Tab Navigation untuk halaman utama setelah login
import AppTabs from "./AppTabs";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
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
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
