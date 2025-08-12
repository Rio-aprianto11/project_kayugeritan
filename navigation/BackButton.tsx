// BackButton.tsx
import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { IconButton } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

/**
 * Mendefinisikan tipe properti untuk komponen BackButton.
 * Ini memastikan onPress adalah fungsi dan style adalah ViewStyle (opsional).
 */
interface BackButtonProps {
  onPress?: () => void;
  style?: ViewStyle;
}

/**
 * Komponen tombol kembali (back button) yang menggunakan IconButton dari React Native Paper.
 *
 * @param {BackButtonProps} props Properti yang diterima oleh komponen.
 */
const BackButton = ({ onPress, style }: BackButtonProps) => {
  const navigation = useNavigation();
  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      // Kembali ke halaman sebelumnya
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
    }
  };
  return (
    <IconButton
      icon='arrow-left'
      size={24}
      iconColor='white'
      onPress={handlePress}
      style={[styles.container, style]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 0,
    padding: 0,
  },
});

export default BackButton;
