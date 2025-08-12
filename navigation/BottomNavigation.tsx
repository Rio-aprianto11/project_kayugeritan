import React from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const BottomNavigation = () => {
  const insets = useSafeAreaInsets();
  return (
    <>
      <View
        style={{
          height: insets.bottom,
          backgroundColor: "#000",
        }}
      />
    </>
  );
};

export default BottomNavigation;
