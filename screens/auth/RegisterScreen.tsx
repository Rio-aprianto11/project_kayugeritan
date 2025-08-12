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
import { TextInput, Button, useTheme, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import BottomNavigation from "../../navigation/BottomNavigation";

const RegisterScreen = () => {
  const navigation = useNavigation();
  const theme = useTheme();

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
            <Text style={styles.headerTitle}>Daftar Akun Baru</Text>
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
              label='Nama Depan'
              mode='outlined'
              style={styles.input}
              theme={{
                roundness: 15,
                colors: {
                  primary: "#1976D2",
                },
              }}
            />
            <TextInput
              label='Nama Belakang'
              mode='outlined'
              style={styles.input}
              theme={{
                roundness: 15,
                colors: {
                  primary: "#1976D2",
                },
              }}
            />
            <TextInput
              label='Nama Suami'
              mode='outlined'
              style={styles.input}
              theme={{
                roundness: 15,
                colors: {
                  primary: "#1976D2",
                },
              }}
            />
            <TextInput
              label='NIK'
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
            <TextInput
              label='Kata Sandi'
              secureTextEntry
              mode='outlined'
              style={styles.input}
              theme={{
                roundness: 15,
                colors: {
                  primary: "#1976D2",
                },
              }}
            />
            <TextInput
              label='Konfirmasi Sandi'
              secureTextEntry
              mode='outlined'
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
              Daftar
            </Button>

            <Text style={styles.login}>
              Sudah memiliki Akun?{" "}
              <Text
                style={styles.link}
                onPress={() => navigation.navigate("Login" as never)}>
                Masuk
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Footer tidak terpengaruh Keyboard */}
      <View style={styles.footer}>
        <Text style={{ color: "#aaa", fontSize: 12 }}>
          © 2025 KKNT Kayugeritan. ITS NU Pekalongan.
        </Text>
      </View>
      <BottomNavigation />
    </View>
  );
};

export default RegisterScreen;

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
