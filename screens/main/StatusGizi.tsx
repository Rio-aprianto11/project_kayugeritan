import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton, Card } from "react-native-paper";
import Constants from "expo-constants";

import BottomNavigation from "../../navigation/BottomNavigation";
import BackButton from "../../navigation/BackButton";

const { width } = Dimensions.get("window");

export default function StatusGizi() {
  const dataAnak = {
    nama: "Muhammad Abdul Aziz",
    umur: "15 bulan",
    jenisKelamin: "Laki-laki",
    berat: 10.5,
    tinggi: 77,
    lingkarKepala: 45,
    tanggal: "5 Agustus 2025",
    status: "Gizi Baik",
    statusColor: "#10B981",
    saran:
      "Pertahankan pola makan sehat dan seimbang. Lanjutkan pemantauan rutin di Posyandu.",
  };

  const measurementData = [
    {
      label: "Berat Badan",
      value: `${dataAnak.berat} kg`,
      icon: "scale-bathroom",
      color: "#3B82F6",
    },
    {
      label: "Tinggi Badan",
      value: `${dataAnak.tinggi} cm`,
      icon: "human-male-height",
      color: "#8B5CF6",
    },
    {
      label: "Lingkar Kepala",
      value: `${dataAnak.lingkarKepala} cm`,
      icon: "head",
      color: "#F59E0B",
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header dengan Pattern */}
      <LinearGradient
        colors={["#50a9f1ff", "#085da8ff"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}>
        {/* Background Circles */}
        <View style={styles.backgroundPattern}>
          <View style={[styles.circle, styles.circle1]} />
          <View style={[styles.circle, styles.circle2]} />
        </View>

        <View style={styles.headerContent}>
          <BackButton style={styles.backButton} />
          <Text style={styles.headerTitle}>Status Gizi</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <IconButton
              icon='account'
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
        {/* Status Card dengan Design Baru */}
        <Card style={styles.statusCard}>
          <View style={styles.statusContent}>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: `${dataAnak.statusColor}15` },
              ]}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: dataAnak.statusColor },
                ]}
              />
              <Text
                style={[styles.statusText, { color: dataAnak.statusColor }]}>
                {dataAnak.status}
              </Text>
            </View>
            <View style={styles.dateContainer}>
              <IconButton
                icon='calendar'
                size={16}
                iconColor='#666'
                style={styles.calendarIcon}
              />
              <Text style={styles.measurementDate}>
                Pengukuran terakhir: {dataAnak.tanggal}
              </Text>
            </View>
          </View>
        </Card>

        {/* Measurement Cards dengan Icon */}
        <View style={styles.measurementContainer}>
          {measurementData.map((item, index) => (
            <Card key={index} style={styles.measurementCard}>
              <View style={styles.measurementContent}>
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: `${item.color}15` },
                  ]}>
                  <IconButton
                    icon={item.icon}
                    iconColor={item.color}
                    size={24}
                    style={styles.measurementIcon}
                  />
                </View>
                <View style={styles.measurementInfo}>
                  <Text style={styles.measurementLabel}>{item.label}</Text>
                  <Text style={styles.measurementValue}>{item.value}</Text>
                </View>
                <View
                  style={[styles.colorBar, { backgroundColor: item.color }]}
                />
              </View>
            </Card>
          ))}
        </View>

        {/* Saran Card dengan Gradient */}
        <LinearGradient
          colors={["#ECFDF5", "#D1FAE5"]}
          style={styles.saranCard}>
          <View style={styles.saranHeader}>
            <View style={styles.saranIconContainer}>
              <IconButton
                icon='trending-up'
                iconColor='#059669'
                size={24}
                style={styles.saranIcon}
              />
            </View>
            <Text style={styles.saranTitle}>Saran & Rekomendasi</Text>
          </View>
          <Text style={styles.saranText}>{dataAnak.saran}</Text>
        </LinearGradient>

        {/* Progress Indicator */}
        <Card style={styles.progressCard}>
          <Text style={styles.progressTitle}>Perkembangan Anak</Text>

          <View style={styles.progressItem}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Status Gizi</Text>
              <Text style={styles.progressValue}>Baik</Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBar,
                  { width: "85%", backgroundColor: "#10B981" },
                ]}
              />
            </View>
          </View>

          <View style={styles.progressItem}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Pertumbuhan</Text>
              <Text style={styles.progressValue}>Normal</Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBar,
                  { width: "78%", backgroundColor: "#3B82F6" },
                ]}
              />
            </View>
          </View>
        </Card>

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
  statusCard: {
    borderRadius: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statusContent: {
    padding: 24,
    alignItems: "center",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 18,
    fontWeight: "700",
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  calendarIcon: {
    margin: 0,
    marginRight: 4,
  },
  measurementDate: {
    fontSize: 14,
    color: "#666",
  },
  measurementContainer: {
    marginBottom: 20,
  },
  measurementCard: {
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  measurementContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  measurementIcon: {
    margin: 0,
  },
  measurementInfo: {
    flex: 1,
  },
  measurementLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
    marginBottom: 4,
  },
  measurementValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
  },
  colorBar: {
    width: 4,
    height: 32,
    borderRadius: 2,
  },
  saranCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#D1FAE5",
  },
  saranHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  saranIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  saranIcon: {
    margin: 0,
  },
  saranTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#065F46",
    flex: 1,
  },
  saranText: {
    fontSize: 15,
    color: "#047857",
    lineHeight: 22,
  },
  progressCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 20,
  },
  progressItem: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  progressValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#10B981",
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 4,
  },
  bottomSpacing: {
    height: 40,
  },
});
