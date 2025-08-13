import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
  Animated,
} from "react-native";
import {
  Modal,
  Portal,
  Button,
  TextInput,
  List,
  IconButton,
  Surface,
  Avatar,
  Menu,
  Divider,
} from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import DateTimePicker from "@react-native-community/datetimepicker";

import SliderContent from "../../components/SliderContent";
import AfterSlide from "../../components/ContentHomeScreen";
import { RootStackParamList } from "../../types";

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;

interface Child {
  name: string;
  age: string;
  avatar: any;
  tanggalLahir?: Date;
}

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  // Dummy data anak
  const [children, setChildren] = useState<Child[]>([
    {
      name: "Muhammad Abdul Aziz",
      age: "7 tahun 0 bulan",
      avatar: require("../../assets/img/baby.jpg"),
    },
  ]);

  // Modal tambah anak
  const [modalVisible, setModalVisible] = useState(false);
  const [newChildName, setNewChildName] = useState("");
  const [newChildAge, setNewChildAge] = useState("");
  const [newChildDate, setNewChildDate] = useState<Date | undefined>(undefined);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [datePickerMode, setDatePickerMode] = useState<"date" | "time">("date");

  // Accordion kontak kader
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(
    null
  );

  // Dropdown menu state
  const [notifMenuVisible, setNotifMenuVisible] = useState(false);
  const [profileMenuVisible, setProfileMenuVisible] = useState(false);

  // Animasi scale untuk menu
  const notifScale = useRef(new Animated.Value(0.8)).current;
  const profileScale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.spring(notifScale, {
      toValue: notifMenuVisible ? 1 : 0.8,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [notifMenuVisible]);

  useEffect(() => {
    Animated.spring(profileScale, {
      toValue: profileMenuVisible ? 1 : 0.8,
      useNativeDriver: true,
      friction: 6,
    }).start();
  }, [profileMenuVisible]);

  const posKaderList = [
    {
      pos: "Pos 1",
      namaPos: "Anggrek",
      kader: [
        { nama: "Bu Siti", kontak: "0812-3456-7890" },
        { nama: "Bu Siti", kontak: "0813-1111-2222" },
      ],
    },
    {
      pos: "Pos 2",
      namaPos: "Melati",
      kader: [{ nama: "Bu Siti", kontak: "0856-9876-5432" }],
    },
    {
      pos: "Pos 3",
      namaPos: "Mawar",
      kader: [{ nama: "Bu Siti", kontak: "0821-1122-3344" }],
    },
    {
      pos: "Pos 4",
      namaPos: "Cempaka",
      kader: [{ nama: "Bu Siti", kontak: "0822-5522-3344" }],
    },
  ];

  const menuItems: Array<{
    icon: string;
    title: string;
    color: string;
    routeName: keyof RootStackParamList;
  }> = [
    {
      icon: "calendar-month",
      title: "Jadwal Posyandu",
      color: "#F5A623",
      routeName: "JadwalPosyandu",
    },
    {
      icon: "chart-line",
      title: "Grafik Tumbuh",
      color: "#7ED321",
      routeName: "GrafikTumbuhKembang",
    },
    {
      icon: "food-apple",
      title: "Status Gizi",
      color: "#BD10E0",
      routeName: "StatusGizi",
    },
    {
      icon: "clipboard-text-clock",
      title: "Riwayat Pelayanan",
      color: "#8B572A",
      routeName: "RiwayatPelayanan",
    },
    {
      icon: "book-open-variant",
      title: "Edukasi Stunting",
      color: "#417505",
      routeName: "EdukasiStunting",
    },
    {
      icon: "alert-circle-outline",
      title: "Peringatan Stunting",
      color: "#D0021B",
      routeName: "PeringatanStunting",
    },
  ];

  const handleNavigation = (routeName: keyof RootStackParamList) => {
    try {
      navigation.navigate({ name: routeName } as any);
    } catch (error) {
      console.warn(`Navigation to ${routeName} failed:`, error);
    }
  };

  const handleAddChild = () => {
    if (newChildName && newChildAge && newChildDate) {
      setChildren([
        ...children,
        {
          name: newChildName,
          age: newChildAge,
          avatar: require("../../assets/img/baby.jpg"),
          tanggalLahir: newChildDate,
        },
      ]);
      setNewChildName("");
      setNewChildAge("");
      setNewChildDate(undefined);
      setModalVisible(false);
    } else {
      console.warn("Lengkapi semua field sebelum menyimpan.");
    }
  };

  return (
    <View style={styles.safeArea}>
      <LinearGradient
        colors={["#50a9f1ff", "#085da8ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.greeting}>Hai Rio</Text>
          <View style={styles.headerIcons}>
            {/* Notifikasi Menu */}
            <Menu
              visible={notifMenuVisible}
              onDismiss={() => setNotifMenuVisible(false)}
              anchor={
                <IconButton
                  icon='bell'
                  iconColor='white'
                  size={20}
                  onPress={() => setNotifMenuVisible(true)}
                />
              }
              style={{ marginTop: 40 }} // posisi biar tidak tabrakan
            >
              <Animated.View style={{ transform: [{ scale: notifScale }] }}>
                <View style={{ width: 260, paddingVertical: 4 }}>
                  <Text
                    style={{
                      fontWeight: "bold",
                      fontSize: 14,
                      paddingHorizontal: 12,
                      marginBottom: 4,
                    }}>
                    Notifikasi
                  </Text>
                  <Divider />
                  {/* Item notifikasi */}
                  {[
                    {
                      title: "Jadwal Posyandu",
                      desc: "Besok pukul 08.00 di Balai RW",
                      time: "1 jam lalu",
                    },
                    {
                      title: "Jadwal Posyandu",
                      desc: "Besok pukul 08.00 di Balai RW",
                      time: "1 jam lalu",
                    },
                    {
                      title: "Jadwal Posyandu",
                      desc: "Besok pukul 08.00 di Balai RW",
                      time: "1 jam lalu",
                    },
                  ].map((notif, idx) => (
                    <TouchableOpacity
                      key={idx}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        borderBottomWidth: idx === 1 ? 0 : 0.5,
                        borderBottomColor: "#eee",
                      }}
                      onPress={() => alert(`Buka: ${notif.title}`)}>
                      <Text
                        style={{
                          fontSize: 13,
                          fontWeight: "600",
                          color: "#333",
                        }}>
                        {notif.title}
                      </Text>
                      <Text style={{ fontSize: 12, color: "#666" }}>
                        {notif.desc}
                      </Text>
                      <Text
                        style={{ fontSize: 10, color: "#999", marginTop: 2 }}>
                        {notif.time}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </Animated.View>
            </Menu>

            {/* Profile Menu */}
            <Menu
              visible={profileMenuVisible}
              onDismiss={() => setProfileMenuVisible(false)}
              anchor={
                <IconButton
                  icon='account-circle'
                  iconColor='white'
                  size={20}
                  onPress={() => setProfileMenuVisible(true)}
                />
              }
              style={{ marginTop: 40 }}>
              <Animated.View style={{ transform: [{ scale: profileScale }] }}>
                <View style={{ width: 200, paddingVertical: 4 }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate("Profil" as any)}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                    }}>
                    <Avatar.Icon
                      size={24}
                      icon='account'
                      style={{ backgroundColor: "#E3F2FD", marginRight: 8 }}
                      color='#1976D2'
                    />
                    <Text style={{ fontSize: 13, fontWeight: "500" }}>
                      Profil Saya
                    </Text>
                  </TouchableOpacity>
                  <Divider />
                  <TouchableOpacity
                    onPress={() => alert("Keluar dari aplikasi")}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                    }}>
                    <Avatar.Icon
                      size={24}
                      icon='logout'
                      style={{ backgroundColor: "#FFEBEE", marginRight: 8 }}
                      color='#E53935'
                    />
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "500",
                        color: "#E53935",
                      }}>
                      Keluar
                    </Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </Menu>
          </View>
        </View>

        <Text style={styles.profileTitle}>Profil Anak</Text>

        {/* Container profil anak full width, slider hanya untuk card anak */}
        <View style={styles.profileContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flex: 1 }}
            contentContainerStyle={{ alignItems: "stretch", paddingBottom: 2 }}>
            {children.map((child, idx) => (
              <View
                key={idx}
                style={[
                  styles.profileCardHorizontal,
                  idx === children.length - 1 ? { marginRight: 24 } : {},
                ]}>
                <View style={styles.backgroundStrip} />
                <Avatar.Image size={48} source={child.avatar} />
                <View style={styles.textContainer}>
                  <Text style={styles.childNameLeft}>{child.name}</Text>
                  <Text style={styles.childAgeLeft}>{child.age}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
          {/* Tombol tambah profil anak tetap di luar slider, beri jarak kiri */}
          <TouchableOpacity
            style={[styles.addProfileCard, { marginLeft: 8 }]}
            onPress={() => setModalVisible(true)}>
            <View style={styles.addIconCircle}>
              <IconButton icon='plus' iconColor='white' size={20} />
            </View>
            <Text style={styles.addText}>Tambah Profil Anak</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleNavigation(item.routeName)}
              activeOpacity={0.7}>
              <Surface style={styles.menuIconWrapper}>
                <IconButton
                  icon={item.icon}
                  iconColor={item.color}
                  size={22}
                  style={{ margin: 0 }}
                />
              </Surface>
              <Text style={styles.menuLabel}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}>
        {/* --- Papan Pengumuman dengan desain lebih menarik --- */}
        <LinearGradient
          colors={["#fceabb", "#f8b500"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.announcementCard}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 8,
            }}>
            <Avatar.Icon
              size={32}
              icon='bullhorn'
              style={{ backgroundColor: "#fffbe6", marginRight: 10 }}
              color='#f8b500'
            />
            <Text style={styles.announcementTitle}>Pengumuman Posyandu</Text>
          </View>
          <Text style={styles.announcementText}>
            📅 Jadwal Posyandu RW 02: 15 Agustus 2025 pukul 08.00 di Balai RW
          </Text>
          <Text style={styles.announcementText}>📍 Posyandu Anggrek</Text>
        </LinearGradient>

        {/* Kontak Kader dengan Accordion */}
        <View style={{ marginVertical: 10 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "bold",
              color: "#333",
              marginBottom: 10,
            }}>
            📋 Nomor Kader Tiap Pos
          </Text>
          <List.Section>
            {posKaderList.map((item, idx) => (
              <List.Accordion
                key={idx}
                title={`${item.pos} - ${item.namaPos}`}
                expanded={expandedAccordion === item.pos}
                onPress={() =>
                  setExpandedAccordion(
                    expandedAccordion === item.pos ? null : item.pos
                  )
                }
                left={(props) => (
                  <List.Icon {...props} icon='account-group' color='#42A5F5' />
                )}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 10,
                  marginBottom: 6,
                  elevation: 2,
                  height: 55,
                }}
                titleStyle={{ fontWeight: "bold", color: "#333" }}>
                {item.kader.map((kader, i) => (
                  <View
                    key={i}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      paddingLeft: 16,
                      marginBottom: 4,
                    }}>
                    <Avatar.Icon
                      size={24}
                      icon='phone'
                      style={{ backgroundColor: "#e3f2fd", marginRight: 8 }}
                      color='#42A5F5'
                    />
                    <View>
                      <Text
                        style={{
                          fontSize: 14,
                          color: "#2e7d32",
                          fontWeight: "bold",
                        }}>
                        {kader.kontak}
                      </Text>
                      <Text style={{ fontSize: 13, color: "#333" }}>
                        {kader.nama}
                      </Text>
                    </View>
                  </View>
                ))}
              </List.Accordion>
            ))}
          </List.Section>
        </View>

        <View style={{ marginVertical: 0 }}>
          <SliderContent />
        </View>

        {/* Konten tambahan */}
        <View style={{ marginTop: 26, marginBottom: -50, flex: 1 }}>
          <AfterSlide />
        </View>
        <View style={styles.containerImageBottom}>
          <Image
            source={require("../../assets/bg.png")}
            style={styles.imageBottom}
          />
        </View>
      </ScrollView>

      {/* Modal Tambah Profil Anak */}
      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modalContainer}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginBottom: 16,
              textAlign: "center",
            }}>
            Tambah Profil Anak
          </Text>
          <TextInput
            label='Nama Anak'
            value={newChildName}
            onChangeText={setNewChildName}
            style={{ marginBottom: 12 }}
            mode='outlined'
          />
          <TextInput
            label='BB Lahir (kg)'
            style={{ marginBottom: 12 }}
            mode='outlined'
          />
          <TextInput
            label='Lingkar Kepala (cm)'
            style={{ marginBottom: 12 }}
            mode='outlined'
          />
          <TextInput
            label='Tempat Lahir'
            value={newChildAge}
            onChangeText={setNewChildAge}
            style={{ marginBottom: 20 }}
            mode='outlined'
          />

          <TouchableOpacity
            onPress={() => setOpenDatePicker(true)}
            style={{ marginBottom: 20 }}
            activeOpacity={0.7}>
            <TextInput
              label='Tanggal Lahir'
              value={
                newChildDate ? newChildDate.toLocaleDateString("id-ID") : ""
              }
              editable={false}
              pointerEvents='none'
              mode='outlined'
            />
          </TouchableOpacity>

          <Button
            mode='contained'
            onPress={handleAddChild}
            style={{ marginBottom: 8 }}>
            Simpan
          </Button>
          <Button onPress={() => setModalVisible(false)}>Batal</Button>
        </Modal>
      </Portal>

      {/* DateTimePicker dipindah ke root agar tidak mengganggu layout modal */}
      {openDatePicker && (
        <DateTimePicker
          value={newChildDate || new Date()}
          mode={datePickerMode}
          display='default'
          onChange={(event, selectedDate) => {
            setOpenDatePicker(false);
            if (event.type === "set" && selectedDate) {
              setNewChildDate(selectedDate);
            }
          }}
          maximumDate={new Date()}
        />
      )}
    </View>
  );
};

export default HomeScreen;

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#42A5F5",
  },
  header: {
    paddingBottom: 20,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  headerIcons: {
    flexDirection: "row",
  },
  profileTitle: {
    fontSize: 16,
    color: "white",
    fontWeight: "600",
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  profileContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  profileCardHorizontal: {
    flexDirection: "column",
    alignItems: "flex-start",
    position: "relative",
    backgroundColor: "#fff",
    paddingVertical: 12,
    flex: 1,
    borderRadius: 12,
    padding: 12,
    marginRight: 8,
    width: 230,
  },
  backgroundStrip: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 50,
    backgroundColor: "#E3F2FD",
    borderRadius: 15,
  },
  textContainer: {
    marginTop: 8,
    alignItems: "flex-start",
  },
  childNameLeft: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  childAgeLeft: {
    fontSize: 11,
    color: "#666",
  },
  addProfileCard: {
    width: 100,
    backgroundColor: "white",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },
  addIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#42A5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  addText: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    lineHeight: 14,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  menuItem: {
    width: "16.66%",
    alignItems: "center",
    marginVertical: 1,
  },
  menuIconWrapper: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 10,
    elevation: 2,
    marginBottom: 3,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: {
    marginTop: 2,
    fontSize: 10,
    textAlign: "center",
    color: "#F5F5F5",
    fontWeight: "600",
    lineHeight: 10,
  },
  content: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  announcementCard: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  announcementTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 6,
    color: "#0D47A1",
  },
  announcementText: {
    fontSize: 14,
    marginBottom: 4,
    color: "#333",
  },
  modalContainer: {
    backgroundColor: "white",
    padding: 24,
    margin: 24,
    borderRadius: 16,
    elevation: 6,
  },
  containerImageBottom: {
    width: width,
    marginHorizontal: -13,
  },
  imageBottom: {
    height: 150,
    resizeMode: "cover",
    width: "100%",
    marginBottom: 40,
  },
});
