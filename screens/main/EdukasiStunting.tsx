import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton, Card } from "react-native-paper";
import Constants from "expo-constants";

import BottomNavigation from "../../navigation/BottomNavigation";
import BackButton from "../../navigation/BackButton";

const { width } = Dimensions.get("window");

export default function EdukasiStunting() {
  const stuntingFacts = [
    {
      title: "Apa itu Stunting?",
      description:
        "Stunting adalah kondisi gagal tumbuh pada anak akibat kekurangan gizi kronis, terutama dalam 1000 hari pertama kehidupan.",
      icon: "information",
      color: "#3B82F6",
    },
    {
      title: "Dampak Stunting",
      description:
        "Dapat menyebabkan gangguan perkembangan fisik dan kognitif yang bersifat permanen jika tidak ditangani dengan baik.",
      icon: "alert-circle",
      color: "#EF4444",
    },
    {
      title: "Pencegahan",
      description:
        "Dapat dicegah dengan pemenuhan gizi seimbang, ASI eksklusif, dan pemantauan tumbuh kembang rutin.",
      icon: "shield-check",
      color: "#10B981",
    },
  ];

  const preventionTips = [
    {
      title: "ASI Eksklusif",
      description: "Berikan ASI eksklusif selama 6 bulan pertama",
      icon: "baby-bottle",
      color: "#8B5CF6",
    },
    {
      title: "MPASI Bergizi",
      description: "Makanan pendamping ASI yang kaya protein dan vitamin",
      icon: "food-apple",
      color: "#F59E0B",
    },
    {
      title: "Pemantauan Rutin",
      description:
        "Kunjungi Posyandu secara teratur untuk memantau pertumbuhan",
      icon: "chart-line",
      color: "#06B6D4",
    },
    {
      title: "Sanitasi Bersih",
      description: "Jaga kebersihan lingkungan dan personal hygiene",
      icon: "water",
      color: "#84CC16",
    },
  ];

  const warningSignsData = [
    "Tinggi badan di bawah standar usia",
    "Berat badan tidak naik atau turun",
    "Lingkar kepala lebih kecil dari normal",
    "Perkembangan motorik terlambat",
    "Mudah sakit dan lama sembuh",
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
          <View style={[styles.circle, styles.circle3]} />
        </View>

        <View style={styles.headerContent}>
          <BackButton style={styles.backButton} />
          <Text style={styles.headerTitle}>Edukasi Stunting</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <IconButton
              icon='school'
              iconColor='white'
              size={40}
              style={styles.heroIcon}
            />
          </View>
          <Text style={styles.heroTitle}>Mari Cegah Stunting</Text>
          <Text style={styles.heroSubtitle}>
            Pelajari cara mencegah dan mengatasi stunting pada anak
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Statistics Card */}
        <Card style={styles.statsCard}>
          <LinearGradient
            colors={["#FEF3C7", "#FDE68A"]}
            style={styles.statsGradient}>
            <View style={styles.statsContent}>
              <View style={styles.statsIconContainer}>
                <IconButton
                  icon='chart-bar'
                  iconColor='#D97706'
                  size={32}
                  style={styles.statsIcon}
                />
              </View>
              <View style={styles.statsInfo}>
                <Text style={styles.statsTitle}>
                  Fakta Stunting di Indonesia
                </Text>
                <Text style={styles.statsValue}>21.6%</Text>
                <Text style={styles.statsDescription}>
                  anak Indonesia mengalami stunting (2022)
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Main Information Cards */}
        <View style={styles.infoContainer}>
          <Text style={styles.sectionTitle}>Informasi Dasar</Text>
          {stuntingFacts.map((item, index) => (
            <Card key={index} style={styles.infoCard}>
              <View style={styles.infoContent}>
                <View
                  style={[
                    styles.infoIconContainer,
                    { backgroundColor: `${item.color}15` },
                  ]}>
                  <IconButton
                    icon={item.icon}
                    iconColor={item.color}
                    size={28}
                    style={styles.infoIcon}
                  />
                </View>
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoTitle}>{item.title}</Text>
                  <Text style={styles.infoDescription}>{item.description}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>

        {/* Prevention Tips */}
        <View style={styles.preventionContainer}>
          <Text style={styles.sectionTitle}>Tips Pencegahan</Text>
          <View style={styles.tipsGrid}>
            {preventionTips.map((tip, index) => (
              <Card key={index} style={styles.tipCard}>
                <View style={styles.tipContent}>
                  <View
                    style={[
                      styles.tipIconContainer,
                      { backgroundColor: `${tip.color}15` },
                    ]}>
                    <IconButton
                      icon={tip.icon}
                      iconColor={tip.color}
                      size={24}
                      style={styles.tipIcon}
                    />
                  </View>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* Warning Signs */}
        <LinearGradient
          colors={["#FEF2F2", "#FEE2E2"]}
          style={styles.warningCard}>
          <View style={styles.warningHeader}>
            <View style={styles.warningIconContainer}>
              <IconButton
                icon='alert-triangle'
                iconColor='#DC2626'
                size={28}
                style={styles.warningIcon}
              />
            </View>
            <Text style={styles.warningTitle}>Tanda-tanda Peringatan</Text>
          </View>
          <View style={styles.warningList}>
            {warningSignsData.map((sign, index) => (
              <View key={index} style={styles.warningItem}>
                <View style={styles.warningBullet} />
                <Text style={styles.warningText}>{sign}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* Action Card */}
        <LinearGradient
          colors={["#ECFDF5", "#D1FAE5"]}
          style={styles.actionCard}>
          <View style={styles.actionHeader}>
            <View style={styles.actionIconContainer}>
              <IconButton
                icon='hand-heart'
                iconColor='#059669'
                size={28}
                style={styles.actionIcon}
              />
            </View>
            <Text style={styles.actionTitle}>Langkah Selanjutnya</Text>
          </View>
          <Text style={styles.actionText}>
            Jika Anda khawatir tentang pertumbuhan anak, segera konsultasikan
            dengan tenaga kesehatan di Puskesmas atau Posyandu terdekat untuk
            pemeriksaan lebih lanjut.
          </Text>
          <View style={styles.actionButtons}>
            <Card style={styles.actionButton}>
              <View style={styles.actionButtonContent}>
                <IconButton
                  icon='phone'
                  iconColor='#059669'
                  size={20}
                  style={styles.actionButtonIcon}
                />
                <Text style={styles.actionButtonText}>Hubungi Puskesmas</Text>
              </View>
            </Card>
          </View>
        </LinearGradient>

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
    paddingHorizontal: 20,
    marginTop: -20,
  },
  statsCard: {
    borderRadius: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: "hidden",
  },
  statsGradient: {
    padding: 24,
  },
  statsContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  statsIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: "rgba(217, 119, 6, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  statsIcon: {
    margin: 0,
  },
  statsInfo: {
    flex: 1,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#92400E",
    marginBottom: 4,
  },
  statsValue: {
    fontSize: 32,
    fontWeight: "800",
    color: "#D97706",
    marginBottom: 2,
  },
  statsDescription: {
    fontSize: 14,
    color: "#A16207",
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  infoContainer: {
    marginBottom: 24,
  },
  infoCard: {
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  infoContent: {
    flexDirection: "row",
    padding: 20,
    alignItems: "flex-start",
  },
  infoIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  infoIcon: {
    margin: 0,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 6,
  },
  infoDescription: {
    fontSize: 15,
    color: "#6B7280",
    lineHeight: 22,
  },
  preventionContainer: {
    marginBottom: 24,
  },
  tipsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  tipCard: {
    width: (width - 52) / 2,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  tipContent: {
    padding: 16,
    alignItems: "center",
  },
  tipIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  tipIcon: {
    margin: 0,
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 6,
  },
  tipDescription: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 16,
  },
  warningCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },
  warningHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  warningIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FEF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  warningIcon: {
    margin: 0,
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#991B1B",
    flex: 1,
  },
  warningList: {
    marginTop: 8,
  },
  warningItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  warningBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#DC2626",
    marginTop: 6,
    marginRight: 12,
  },
  warningText: {
    fontSize: 15,
    color: "#B91C1C",
    lineHeight: 22,
    flex: 1,
  },
  actionCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#D1FAE5",
  },
  actionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  actionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  actionIcon: {
    margin: 0,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#065F46",
    flex: 1,
  },
  actionText: {
    fontSize: 15,
    color: "#047857",
    lineHeight: 22,
    marginBottom: 16,
  },
  actionButtons: {
    marginTop: 8,
  },
  actionButton: {
    borderRadius: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  actionButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    justifyContent: "center",
  },
  actionButtonIcon: {
    margin: 0,
    marginRight: 8,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#059669",
  },
  bottomSpacing: {
    height: 40,
  },
});
