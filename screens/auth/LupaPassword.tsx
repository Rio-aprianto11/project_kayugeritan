import React from "react";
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

const LupaPassword = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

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
            <Text style={styles.headerTitle}>Lupa Kata Sandi</Text>
          </View>

          {/* Gambar Ilustrasi */}
          <Image
            source={require("../../assets/password.png")}
            style={styles.image}
            resizeMode='contain'
          />
          <Text variant='bodySmall' style={{ marginBottom: 16 }}>
            Masukan nomor Handphone yang terdaftar di Daposka untuk mengatur
            ulang kata sandi akun Anda. Kami akan mengirimkan kode verifikasi ke
            nomor tersebut.
          </Text>

          {/* Form Input */}
          <View style={styles.form}>
            <TextInput
              label='Nomor WhatsApp'
              mode='outlined'
              keyboardType='number-pad'
              style={styles.input}
              theme={{
                roundness: 15,
                colors: {
                  primary: "#1976D2",
                },
              }}
            />

            <Button
              mode='contained'
              style={styles.button}
              onPress={() => console.log("Daftar")}>
              Lanjut
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Footer tidak terpengaruh Keyboard */}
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

export default LupaPassword;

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
    width: 300,
    height: 200,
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
