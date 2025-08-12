import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { TextInput, Button, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const LoginScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const [nomorWa, setNomorWa] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Cek login sederhana, ganti dengan validasi asli jika sudah ada backend
    if (nomorWa && password) {
      navigation.navigate("AppTabs" as never);
    } else {
      alert("Silakan isi semua field terlebih dahulu.");
    }
  };

  return (
    <View style={styles.wrapper}>
      <KeyboardAvoidingView
        style={styles.contentWrapper}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={80}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps='handled'>
          {/* Header Bar */}
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name='arrow-back' size={24} color='black' />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Masuk Akun</Text>
          </View>

          {/* Gambar Ilustrasi */}
          <Image
            source={require("../../assets/onboarding.jpg")}
            style={styles.image}
            resizeMode='contain'
          />

          {/* Form Input */}
          <View style={styles.form}>
            <TextInput
              label='Nomor WhatsApp'
              mode='outlined'
              keyboardType='number-pad'
              value={nomorWa}
              onChangeText={setNomorWa}
              style={styles.input}
              theme={{
                roundness: 15,
                colors: { primary: "#1976D2" },
              }}
            />
            <TextInput
              label='Kata Sandi'
              secureTextEntry
              mode='outlined'
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              theme={{
                roundness: 15,
                colors: { primary: "#1976D2" },
              }}
            />
            <Text
              variant='labelLarge'
              style={styles.lupaSandi}
              onPress={() => navigation.navigate("LupaPassword" as never)}>
              Lupa Kata Sandi?
            </Text>

            <Button
              mode='contained'
              style={styles.button}
              onPress={handleLogin}>
              Masuk
            </Button>

            <Text style={styles.login}>
              Belum memiliki Akun?{" "}
              <Text
                style={styles.link}
                onPress={() => navigation.navigate("Register" as never)}>
                Daftar
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={{ color: "#aaa", fontSize: 12 }}>
          © 2025 KKNT Kayugeritan. ITS NU Pekalongan.
        </Text>
      </View>
      <View
        style={{
          height: insets.bottom,
          backgroundColor: "#000",
        }}
      />
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
  },
  contentWrapper: {
    flex: 1,
    paddingTop: 25,
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  image: {
    width: 200,
    height: 160,
    alignSelf: "center",
    marginBottom: 24,
  },
  form: {
    flex: 1,
  },
  input: {
    marginBottom: 16,
    borderRadius: 15,
  },
  button: {
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 15,
  },
  login: {
    fontSize: 14,
    textAlign: "center",
  },
  lupaSandi: {
    color: "#007AFF",
    fontWeight: "500",
    textAlign: "right",
    marginBottom: 16,
  },
  link: {
    color: "#007AFF",
    fontWeight: "500",
  },
  footer: {
    alignItems: "center",
    paddingVertical: 25,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#e1eaf3ff",
  },
});
