import React, { useState } from "react";
import { View, ScrollView, StyleSheet, Alert } from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  TextInput,
  Avatar,
  Divider,
  List,
  Portal,
  Modal,
  Surface,
  IconButton,
} from "react-native-paper";

const ProfilScreen = () => {
  const [visible, setVisible] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [passwordMode, setPasswordMode] = useState(false);

  // State untuk data profil
  const [profileData, setProfileData] = useState({
    name: "Bunda Sari",
    phone: "+62 812-3456-7890",
    address: "Jl. Melati No. 10, Kayugeritan",
    birthDate: "15 Januari 1985",
    gender: "Perempuan",
  });

  // State untuk password
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // State untuk form edit
  const [editData, setEditData] = useState(profileData);

  const showModal = () => setVisible(true);
  const hideModal = () => {
    setVisible(false);
    setEditMode(false);
    setPasswordMode(false);
    setEditData(profileData);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleSaveProfile = () => {
    setProfileData(editData);
    Alert.alert("Berhasil", "Profil berhasil diperbarui");
    hideModal();
  };

  const handleChangePassword = () => {
    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      Alert.alert("Error", "Semua field password harus diisi");
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      Alert.alert("Error", "Password baru dan konfirmasi password tidak cocok");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      Alert.alert("Error", "Password baru minimal 6 karakter");
      return;
    }

    Alert.alert("Berhasil", "Password berhasil diubah");
    hideModal();
  };

  const containerStyle = {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 8,
  };

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.surface} elevation={2}>
        {/* Header Profile */}
        <View style={styles.headerContainer}>
          <Avatar.Image
            size={120}
            source={require("../../assets/img/baby.jpg")}
            style={styles.avatar}
          />
          <IconButton
            icon='camera'
            size={20}
            iconColor='#1976D2'
            containerColor='#E3F2FD'
            style={styles.cameraIcon}
            onPress={() =>
              Alert.alert("Info", "Fitur ganti foto akan segera tersedia")
            }
          />
        </View>

        <Title style={styles.name}>{profileData.name}</Title>
      </Surface>

      {/* Profile Information */}
      <Card style={styles.card} elevation={2}>
        <Card.Title
          title='Informasi Pribadi'
          left={(props) => <Avatar.Icon {...props} icon='account' />}
          right={(props) => (
            <IconButton
              {...props}
              icon='pencil'
              onPress={() => {
                setEditMode(true);
                showModal();
              }}
            />
          )}
        />
        <Card.Content>
          <List.Item
            title='Nama Lengkap'
            description={profileData.name}
            left={() => <List.Icon icon='account' />}
          />
          <List.Item
            title='Nomor Telepon'
            description={profileData.phone}
            left={() => <List.Icon icon='phone' />}
          />
          <List.Item
            title='Alamat'
            description={profileData.address}
            left={() => <List.Icon icon='home' />}
          />
          <List.Item
            title='Tanggal Lahir'
            description={profileData.birthDate}
            left={() => <List.Icon icon='calendar' />}
          />
          <List.Item
            title='Jenis Kelamin'
            description={profileData.gender}
            left={() => <List.Icon icon='gender-male-female' />}
          />
        </Card.Content>
      </Card>

      {/* Security Settings */}
      <Card style={styles.card} elevation={2}>
        <Card.Title
          title='Keamanan'
          left={(props) => <Avatar.Icon {...props} icon='shield-account' />}
        />
        <Card.Content>
          <List.Item
            title='Ubah Kata Sandi'
            description='Perbarui kata sandi untuk keamanan akun'
            left={() => <List.Icon icon='lock' />}
            right={() => <List.Icon icon='chevron-right' />}
            onPress={() => {
              setPasswordMode(true);
              showModal();
            }}
          />
        </Card.Content>
      </Card>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <Button
          mode='contained'
          icon='logout'
          onPress={() =>
            Alert.alert("Konfirmasi", "Apakah Anda yakin ingin keluar?")
          }
          style={styles.logoutButton}
          buttonColor='#D32F2F'>
          Keluar
        </Button>
      </View>

      {/* Modal untuk Edit Profile atau Change Password */}
      <Portal>
        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={containerStyle}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {editMode ? (
              <>
                <Title>Edit Profil</Title>
                <TextInput
                  label='Nama Lengkap'
                  value={editData.name}
                  onChangeText={(text) =>
                    setEditData({ ...editData, name: text })
                  }
                  style={styles.input}
                  mode='outlined'
                />
                <TextInput
                  label='Nomor Telepon'
                  value={editData.phone}
                  onChangeText={(text) =>
                    setEditData({ ...editData, phone: text })
                  }
                  style={styles.input}
                  mode='outlined'
                  keyboardType='phone-pad'
                />
                <TextInput
                  label='Alamat'
                  value={editData.address}
                  onChangeText={(text) =>
                    setEditData({ ...editData, address: text })
                  }
                  style={styles.input}
                  mode='outlined'
                  multiline
                />
                <TextInput
                  label='Tanggal Lahir'
                  value={editData.birthDate}
                  onChangeText={(text) =>
                    setEditData({ ...editData, birthDate: text })
                  }
                  style={styles.input}
                  mode='outlined'
                />
                <TextInput
                  label='Jenis Kelamin'
                  value={editData.gender}
                  onChangeText={(text) =>
                    setEditData({ ...editData, gender: text })
                  }
                  style={styles.input}
                  mode='outlined'
                />
                <View style={styles.modalButtons}>
                  <Button
                    mode='outlined'
                    onPress={hideModal}
                    style={styles.modalButton}>
                    Batal
                  </Button>
                  <Button
                    mode='contained'
                    onPress={handleSaveProfile}
                    style={styles.modalButton}>
                    Simpan
                  </Button>
                </View>
              </>
            ) : passwordMode ? (
              <>
                <Title>Ubah Kata Sandi</Title>
                <TextInput
                  label='Kata Sandi Lama'
                  value={passwordData.currentPassword}
                  onChangeText={(text) =>
                    setPasswordData({ ...passwordData, currentPassword: text })
                  }
                  style={styles.input}
                  mode='outlined'
                  secureTextEntry
                  right={<TextInput.Icon icon='eye' />}
                />
                <TextInput
                  label='Kata Sandi Baru'
                  value={passwordData.newPassword}
                  onChangeText={(text) =>
                    setPasswordData({ ...passwordData, newPassword: text })
                  }
                  style={styles.input}
                  mode='outlined'
                  secureTextEntry
                  right={<TextInput.Icon icon='eye' />}
                />
                <TextInput
                  label='Konfirmasi Kata Sandi Baru'
                  value={passwordData.confirmPassword}
                  onChangeText={(text) =>
                    setPasswordData({ ...passwordData, confirmPassword: text })
                  }
                  style={styles.input}
                  mode='outlined'
                  secureTextEntry
                  right={<TextInput.Icon icon='eye' />}
                />
                <View style={styles.modalButtons}>
                  <Button
                    mode='outlined'
                    onPress={hideModal}
                    style={styles.modalButton}>
                    Batal
                  </Button>
                  <Button
                    mode='contained'
                    onPress={handleChangePassword}
                    style={styles.modalButton}>
                    Ubah Password
                  </Button>
                </View>
              </>
            ) : null}
          </ScrollView>
        </Modal>
      </Portal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingVertical: 20,
  },
  surface: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  headerContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    marginBottom: 16,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 10,
    right: -5,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  card: {
    margin: 16,
    marginTop: 8,
    borderRadius: 12,
  },
  buttonContainer: {
    margin: 16,
    marginTop: 24,
  },
  logoutButton: {
    paddingVertical: 8,
    borderRadius: 8,
  },
  input: {
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 8,
  },
});

export default ProfilScreen;
