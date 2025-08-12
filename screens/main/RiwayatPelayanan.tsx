import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton, Card } from "react-native-paper";
import Constants from "expo-constants";

import BottomNavigation from "../../navigation/BottomNavigation";
import BackButton from "../../navigation/BackButton";

const { width } = Dimensions.get("window");

export default function RiwayatPelayanan() {
  const [selectedTab, setSelectedTab] = useState("semua");

  const dataAnak = {
    nama: "Muhammad Abdul Aziz",
    umur: "15 bulan",
    jenisKelamin: "Laki-laki",
  };

  const riwayatData = [
    {
      id: "1",
      tanggal: "5 Agustus 2025",
      waktu: "08:30 WIB",
      jenis: "penimbangan",
      judul: "Penimbangan & Pengukuran",
      detail: "Berat: 10.5 kg, Tinggi: 77 cm, Lingkar Kepala: 45 cm",
      petugas: "Bidan Sarah",
      lokasi: "POS 2 Balai RW 01",
      status: "completed",
      color: "#10B981",
      icon: "scale-bathroom",
      hasil: "Gizi Baik",
    },
    {
      id: "2",
      tanggal: "22 Juli 2025",
      waktu: "09:15 WIB",
      jenis: "imunisasi",
      judul: "Imunisasi DPT-HiB-Hep B",
      detail: "Dosis ke-3, tidak ada efek samping",
      petugas: "Perawat Dina",
      lokasi: "POS 1 Balai RW 01",
      status: "completed",
      color: "#3B82F6",
      icon: "needle",
      hasil: "Berhasil",
    },
    {
      id: "3",
      tanggal: "8 Juli 2025",
      waktu: "08:45 WIB",
      jenis: "konsultasi",
      judul: "Konsultasi Gizi",
      detail: "Pemberian vitamin A, konsultasi pola makan",
      petugas: "Dr. Fitri",
      lokasi: "POS 3 Balai RW 01",
      status: "completed",
      color: "#F59E0B",
      icon: "food-apple",
      hasil: "Perbaikan Pola Makan",
    },
    {
      id: "4",
      tanggal: "24 Juni 2025",
      waktu: "09:00 WIB",
      jenis: "pemeriksaan",
      judul: "Pemeriksaan Kesehatan Umum",
      detail: "Cek kondisi fisik, refleks, dan perkembangan motorik",
      petugas: "Dr. Ahmad",
      lokasi: "POS 2 Balai RW 01",
      status: "completed",
      color: "#8B5CF6",
      icon: "stethoscope",
      hasil: "Sehat",
    },
    {
      id: "5",
      tanggal: "10 Juni 2025",
      waktu: "08:20 WIB",
      jenis: "penimbangan",
      judul: "Penimbangan Rutin",
      detail: "Berat: 10.2 kg, Tinggi: 75 cm, Lingkar Kepala: 44 cm",
      petugas: "Bidan Sarah",
      lokasi: "POS 1 Balai RW 01",
      status: "completed",
      color: "#10B981",
      icon: "scale-bathroom",
      hasil: "Gizi Baik",
    },
  ];

  const tabs = [
    { key: "semua", label: "Semua", count: riwayatData.length },
    {
      key: "penimbangan",
      label: "Penimbangan",
      count: riwayatData.filter((item) => item.jenis === "penimbangan").length,
    },
    {
      key: "imunisasi",
      label: "Imunisasi",
      count: riwayatData.filter((item) => item.jenis === "imunisasi").length,
    },
    {
      key: "konsultasi",
      label: "Konsultasi",
      count: riwayatData.filter((item) => item.jenis === "konsultasi").length,
    },
  ];

  const filteredData =
    selectedTab === "semua"
      ? riwayatData
      : riwayatData.filter((item) => item.jenis === selectedTab);

  return (
    <View style={styles.container}>
      {/* Header dengan Gradient Purple */}
      <LinearGradient
        colors={["#50a9f1ff", "#085da8ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}>
        {/* Background Pattern */}
        <View style={styles.backgroundPattern}>
          <View style={[styles.circle, styles.circle1]} />
          <View style={[styles.circle, styles.circle2]} />
          <View style={[styles.circle, styles.circle3]} />
        </View>

        <View style={styles.headerContent}>
          <BackButton style={styles.backButton} />
          <Text style={styles.headerTitle}>Riwayat Pelayanan</Text>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <IconButton
              icon='clipboard-text'
              iconColor='white'
              size={32}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.childName}>{dataAnak.nama}</Text>
          <Text style={styles.childAge}>
            {dataAnak.umur} • {dataAnak.jenisKelamin}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tab Filter */}
        <View style={styles.tabContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabScrollContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.key}
                style={[
                  styles.tabButton,
                  selectedTab === tab.key && styles.tabButtonActive,
                ]}
                onPress={() => setSelectedTab(tab.key)}>
                <Text
                  style={[
                    styles.tabText,
                    selectedTab === tab.key && styles.tabTextActive,
                  ]}>
                  {tab.label}
                </Text>
                <View
                  style={[
                    styles.tabBadge,
                    selectedTab === tab.key && styles.tabBadgeActive,
                  ]}>
                  <Text
                    style={[
                      styles.tabBadgeText,
                      selectedTab === tab.key && styles.tabBadgeTextActive,
                    ]}>
                    {tab.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Summary Card */}
        <Card style={styles.summaryCard}>
          <View style={styles.summaryContent}>
            <View style={styles.summaryHeader}>
              <View style={styles.summaryIconContainer}>
                <IconButton
                  icon='chart-line'
                  iconColor='#085da8ff'
                  size={24}
                  style={styles.summaryIcon}
                />
              </View>
              <Text style={styles.summaryTitle}>Ringkasan Pelayanan</Text>
            </View>
            <View style={styles.summaryStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{riwayatData.length}</Text>
                <Text style={styles.statLabel}>Total Kunjungan</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: "#10B981" }]}>
                  {
                    riwayatData.filter((item) => item.jenis === "penimbangan")
                      .length
                  }
                </Text>
                <Text style={styles.statLabel}>Penimbangan</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={[styles.statNumber, { color: "#3B82F6" }]}>
                  {
                    riwayatData.filter((item) => item.jenis === "imunisasi")
                      .length
                  }
                </Text>
                <Text style={styles.statLabel}>Imunisasi</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Riwayat List */}
        <View style={styles.listContainer}>
          {filteredData.map((item, index) => (
            <Card
              key={item.id}
              style={[styles.riwayatCard, { marginTop: index === 0 ? 0 : 16 }]}>
              <View style={styles.cardContent}>
                {/* Left Section - Icon & Color Bar */}
                <View style={styles.leftSection}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: `${item.color}15` },
                    ]}>
                    <IconButton
                      icon={item.icon}
                      iconColor={item.color}
                      size={24}
                      style={styles.cardIcon}
                    />
                  </View>
                  <View
                    style={[styles.colorLine, { backgroundColor: item.color }]}
                  />
                </View>

                {/* Content Section */}
                <View style={styles.cardContentSection}>
                  <View style={styles.cardHeader}>
                    <View style={styles.cardTitleContainer}>
                      <Text style={styles.cardTitle}>{item.judul}</Text>
                      <View
                        style={[
                          styles.resultBadge,
                          { backgroundColor: `${item.color}15` },
                        ]}>
                        <Text
                          style={[styles.resultText, { color: item.color }]}>
                          {item.hasil}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.cardDate}>{item.tanggal}</Text>
                  </View>

                  <Text style={styles.cardDetail}>{item.detail}</Text>

                  <View style={styles.cardFooter}>
                    <View style={styles.footerItem}>
                      <IconButton
                        icon='account-circle'
                        size={16}
                        iconColor='#6B7280'
                        style={styles.footerIcon}
                      />
                      <Text style={styles.footerText}>{item.petugas}</Text>
                    </View>
                    <View style={styles.footerItem}>
                      <IconButton
                        icon='map-marker'
                        size={16}
                        iconColor='#6B7280'
                        style={styles.footerIcon}
                      />
                      <Text style={styles.footerText}>{item.lokasi}</Text>
                    </View>
                    <View style={styles.footerItem}>
                      <IconButton
                        icon='clock'
                        size={16}
                        iconColor='#6B7280'
                        style={styles.footerIcon}
                      />
                      <Text style={styles.footerText}>{item.waktu}</Text>
                    </View>
                  </View>
                </View>
              </View>
            </Card>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: Constants.statusBarHeight,
  },
  header: {
    paddingBottom: 32,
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
    width: 160,
    height: 160,
    top: -80,
    left: -80,
  },
  circle2: {
    width: 120,
    height: 120,
    bottom: -60,
    right: -60,
  },
  circle3: {
    width: 80,
    height: 80,
    top: 40,
    right: -20,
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
  downloadButton: {
    margin: 0,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  profileSection: {
    alignItems: "center",
    marginTop: 20,
    zIndex: 1,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    margin: 0,
  },
  childName: {
    fontSize: 24,
    fontWeight: "700",
    color: "white",
    marginBottom: 4,
  },
  childAge: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: -16,
  },
  tabContainer: {
    marginTop: 24,
    marginBottom: 20,
  },
  tabScrollContainer: {
    paddingRight: 20,
  },
  tabButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  tabButtonActive: {
    backgroundColor: "#085da8ff",
    borderColor: "#085da8ff",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    marginRight: 6,
  },
  tabTextActive: {
    color: "white",
  },
  tabBadge: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 24,
    alignItems: "center",
  },
  tabBadgeActive: {
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  tabBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
  },
  tabBadgeTextActive: {
    color: "white",
  },
  summaryCard: {
    borderRadius: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryContent: {
    padding: 24,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  summaryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#8B5CF615",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  summaryIcon: {
    margin: 0,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
  },
  summaryStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "700",
    color: "#085da8ff",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
  },
  listContainer: {
    marginBottom: 20,
  },
  riwayatCard: {
    borderRadius: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: "row",
    padding: 20,
  },
  leftSection: {
    alignItems: "center",
    marginRight: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  cardIcon: {
    margin: 0,
  },
  colorLine: {
    width: 4,
    flex: 1,
    borderRadius: 2,
    minHeight: 60,
  },
  cardContentSection: {
    flex: 1,
  },
  cardHeader: {
    marginBottom: 8,
  },
  cardTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    flex: 1,
    marginRight: 8,
  },
  resultBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  resultText: {
    fontSize: 11,
    fontWeight: "600",
  },
  cardDate: {
    fontSize: 14,
    color: "#085da8ff",
    fontWeight: "600",
  },
  cardDetail: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  footerItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 16,
    marginBottom: 4,
  },
  footerIcon: {
    margin: 0,
    marginRight: -4,
  },
  footerText: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  bottomSpacing: {
    height: 40,
  },
});
