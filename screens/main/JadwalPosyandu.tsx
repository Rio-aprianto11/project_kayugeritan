import React from "react";
import { View, FlatList, StyleSheet, Dimensions } from "react-native";
import { Text, Card, IconButton, Surface } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import Constants from "expo-constants";
import { useNavigation } from "@react-navigation/native";
import BackButton from "../../navigation/BackButton";

import BottomNavigation from "../../navigation/BottomNavigation";

const dataJadwal = [
  {
    id: "1",
    tanggal: "Senin, 5 Agustus 2025",
    hari: "Senin",
    bulan: "Agu",
    tgl: "05",
    waktu: "08.00 - 10.00 WIB",
    lokasi: "POS 2 Balai RW 01",
    kegiatan: "Penimbangan dan Imunisasi",
    status: "upcoming",
    color: "#4CAF50",
  },
  {
    id: "2",
    tanggal: "Senin, 19 Agustus 2025",
    hari: "Senin",
    bulan: "Agu",
    tgl: "19",
    waktu: "08.00 - 10.00 WIB",
    lokasi: "POS 3 Balai RW 01",
    kegiatan: "Pemeriksaan Gizi dan Konsultasi",
    status: "scheduled",
    color: "#2196F3",
  },
  {
    id: "3",
    tanggal: "Senin, 2 September 2025",
    hari: "Senin",
    bulan: "Sep",
    tgl: "02",
    waktu: "08.00 - 11.00 WIB",
    lokasi: "POS 4 Balai RW 01",
    kegiatan: "Posyandu Balita & Lansia",
    status: "scheduled",
    color: "#2196F3",
  },
  {
    id: "4",
    tanggal: "Senin, 2 September 2025",
    hari: "Senin",
    bulan: "Sep",
    tgl: "02",
    waktu: "08.00 - 11.00 WIB",
    lokasi: "POS 4 Balai RW 01",
    kegiatan: "Posyandu Balita & Lansia",
    status: "scheduled",
    color: "#2196F3",
  },
  {
    id: "5",
    tanggal: "Senin, 2 September 2025",
    hari: "Senin",
    bulan: "Sep",
    tgl: "02",
    waktu: "08.00 - 11.00 WIB",
    lokasi: "POS 4 Balai RW 01",
    kegiatan: "Posyandu Balita & Lansia",
    status: "scheduled",
    color: "#2196F3",
  },
  {
    id: "6",
    tanggal: "Senin, 2 September 2025",
    hari: "Senin",
    bulan: "Sep",
    tgl: "02",
    waktu: "08.00 - 11.00 WIB",
    lokasi: "POS 4 Balai RW 01",
    kegiatan: "Posyandu Balita & Lansia",
    status: "scheduled",
    color: "#2196F3",
  },
];

const JadwalPosyandu = () => {
  const navigation = useNavigation();
  const renderItem = ({
    item,
    index,
  }: {
    item: (typeof dataJadwal)[0];
    index: number;
  }) => (
    <Card
      style={[styles.card, { marginTop: index === 0 ? 0 : 12 }]}
      mode='outlined'>
      <View style={styles.cardContainer}>
        {/* Date Section */}
        <View style={styles.dateSection}>
          <Surface style={[styles.dateCard, { backgroundColor: item.color }]}>
            <Text style={styles.dateText}>{item.tgl}</Text>
            <Text style={styles.monthText}>{item.bulan.toUpperCase()}</Text>
          </Surface>
          <Text style={styles.dayText}>{item.hari}</Text>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          <View style={styles.headerRow}>
            <Text style={styles.titleText}>{item.kegiatan}</Text>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: `${item.color}20` },
              ]}>
              <Text style={[styles.statusText, { color: item.color }]}>
                {item.status === "upcoming" ? "Segera" : "Terjadwal"}
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <IconButton
                icon='clock-outline'
                size={16}
                iconColor='#666'
                style={styles.detailIcon}
              />
              <Text style={styles.detailText}>{item.waktu}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <IconButton
                icon='map-marker-outline'
                size={16}
                iconColor='#666'
                style={styles.detailIcon}
              />
              <Text style={styles.detailText}>{item.lokasi}</Text>
            </View>
          </View>
        </View>

        {/* Action Button */}
        <View style={styles.actionSection}>
          <IconButton
            icon='chevron-right'
            size={20}
            iconColor='#999'
            style={styles.actionButton}
          />
        </View>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      {/* Header with Gradient */}
      <LinearGradient
        colors={["#50a9f1ff", "#085da8ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}>
        {/* Background Circles */}
        <View style={styles.backgroundPattern}>
          <View style={[styles.circle, styles.circle1]} />
          <View style={[styles.circle, styles.circle2]} />
          <View style={[styles.circle, styles.circle3]} />
        </View>

        <View style={styles.headerContent}>
          <BackButton style={styles.backButton} />
          <Text style={styles.headerTitle}>Jadwal Posyandu</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <IconButton
              icon='calendar-month'
              iconColor='white'
              size={40}
              style={styles.heroIcon}
            />
          </View>
          <Text style={styles.heroTitle}>Mari Lihat Jadwal Posyandu</Text>
          <Text style={styles.heroSubtitle}>
            Agar kita tidak melewatkan jadwal penting untuk kesehatan anak
          </Text>
        </View>
      </LinearGradient>

      {/* Content */}
      <Card style={styles.content}>
        <FlatList
          data={dataJadwal}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </Card>
      {/* Bottom Navigation */}
      <BottomNavigation />
    </View>
  );
};

export default JadwalPosyandu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingTop: Constants.statusBarHeight,
  },
  header: {
    paddingBottom: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    position: "relative",
    overflow: "hidden",
  },
  backgroundPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  circle: {
    position: "absolute",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 100,
  },
  circle1: {
    width: 180,
    height: 180,
    top: -90,
    left: -90,
  },
  circle2: {
    width: 140,
    height: 140,
    bottom: -70,
    right: -70,
  },
  circle3: {
    width: 100,
    height: 100,
    top: 50,
    right: -50,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    zIndex: 1,
  },
  backButton: {
    margin: 0,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "white",
    textAlign: "center",
    flex: 1,
  },
  heroSection: {
    alignItems: "center",
    marginTop: 24,
    zIndex: 1,
    paddingHorizontal: 20,
  },
  heroIconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  heroIcon: {
    margin: 0,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: "700",
    color: "white",
    marginBottom: 8,
    textAlign: "center",
  },
  heroSubtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    lineHeight: 22,
  },
  content: {
    flex: 1,
    marginTop: -12,
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  card: {
    borderRadius: 16,
    backgroundColor: "white",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderColor: "transparent",
  },
  cardContainer: {
    flexDirection: "row",
    padding: 16,
    alignItems: "center",
  },
  dateSection: {
    alignItems: "center",
    marginRight: 16,
  },
  dateCard: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  dateText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
  monthText: {
    fontSize: 10,
    fontWeight: "600",
    color: "white",
    marginTop: -2,
  },
  dayText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
    fontWeight: "500",
  },
  contentSection: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "600",
  },
  detailRow: {
    marginBottom: 4,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  detailIcon: {
    margin: 0,
    marginRight: 4,
  },
  detailText: {
    fontSize: 14,
    color: "#666",
    flex: 1,
  },
  actionSection: {
    marginLeft: 8,
  },
  actionButton: {
    margin: 0,
  },
});
