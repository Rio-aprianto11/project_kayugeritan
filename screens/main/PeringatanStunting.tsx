import React from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton, Card } from "react-native-paper";
import Constants from "expo-constants";

import BottomNavigation from "../../navigation/BottomNavigation";
import BackButton from "../../navigation/BackButton";

const { width } = Dimensions.get("window");

export default function PeringatanStunting() {
  const childData = {
    nama: "Muhammad Abdul Aziz",
    umur: "15 bulan",
    riskLevel: "Tinggi",
    lastCheckup: "5 Agustus 2025",
    nextCheckup: "12 Agustus 2025",
  };

  const warningAlerts = [
    {
      id: 1,
      level: "Darurat",
      title: "Tinggi Badan Sangat Rendah",
      description: "Tinggi badan anak berada di bawah -3 SD dari standar WHO",
      icon: "alert-octagon",
      color: "#DC2626",
      bgColor: "#FEF2F2",
      borderColor: "#FECACA",
      urgency: "Segera",
      action: "Konsultasi dokter dalam 24 jam",
    },
    {
      id: 2,
      level: "Peringatan",
      title: "Berat Badan Tidak Naik",
      description: "Tidak ada kenaikan berat badan dalam 2 bulan terakhir",
      icon: "alert-triangle",
      color: "#F59E0B",
      bgColor: "#FFFBEB",
      borderColor: "#FDE68A",
      urgency: "3 Hari",
      action: "Kunjungi Puskesmas terdekat",
    },
    {
      id: 3,
      level: "Perhatian",
      title: "Asupan Gizi Kurang",
      description: "Pola makan tidak memenuhi kebutuhan gizi harian",
      icon: "alert-circle",
      color: "#EF4444",
      bgColor: "#FEF2F2",
      borderColor: "#FEE2E2",
      urgency: "1 Minggu",
      action: "Konsultasi ahli gizi",
    },
  ];

  const riskFactors = [
    {
      factor: "Riwayat BBLR",
      status: "Ya",
      risk: "Tinggi",
      icon: "baby",
      color: "#DC2626",
    },
    {
      factor: "ASI Eksklusif",
      status: "Tidak",
      risk: "Sedang",
      icon: "bottle",
      color: "#F59E0B",
    },
    {
      factor: "Imunisasi Lengkap",
      status: "Belum",
      risk: "Sedang",
      icon: "medical-bag",
      color: "#F59E0B",
    },
    {
      factor: "Sanitasi Rumah",
      status: "Kurang",
      risk: "Rendah",
      icon: "home",
      color: "#10B981",
    },
  ];

  const emergencyContacts = [
    {
      name: "Puskesmas Kecamatan",
      phone: "(021) 1234-5678",
      type: "24 Jam",
      icon: "hospital-building",
    },
    {
      name: "Hotline Gizi Anak",
      phone: "119",
      type: "Gratis",
      icon: "phone",
    },
    {
      name: "Posyandu Terdekat",
      phone: "(021) 8765-4321",
      type: "Senin-Jumat",
      icon: "account-group",
    },
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Darurat":
        return "#DC2626";
      case "Peringatan":
        return "#F59E0B";
      case "Perhatian":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  };

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case "Tinggi":
        return "#FEF2F2";
      case "Sedang":
        return "#FFFBEB";
      case "Rendah":
        return "#F0FDF4";
      default:
        return "#F9FAFB";
    }
  };

  return (
    <View style={styles.container}>
      {/* Header dengan Pattern */}
      <LinearGradient
        colors={["#DC2626", "#B91C1C"]}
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
          <Text style={styles.headerTitle}>Peringatan Stunting</Text>
        </View>

        {/* Alert Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <IconButton
              icon='alert-octagon'
              iconColor='white'
              size={36}
              style={styles.heroIcon}
            />
          </View>
          <Text style={styles.heroTitle}>Perhatian Diperlukan!</Text>
          <Text style={styles.heroSubtitle}>
            {childData.nama} memiliki risiko stunting yang perlu ditangani
            segera
          </Text>
          <View style={styles.riskBadge}>
            <Text style={styles.riskBadgeText}>
              Risiko: {childData.riskLevel}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Stats */}
        <Card style={styles.quickStatsCard}>
          <View style={styles.quickStatsContent}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Peringatan Aktif</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>7</Text>
              <Text style={styles.statLabel}>Hari Tersisa</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>85%</Text>
              <Text style={styles.statLabel}>Risiko Level</Text>
            </View>
          </View>
        </Card>

        {/* Warning Alerts */}
        <View style={styles.alertsContainer}>
          <Text style={styles.sectionTitle}>Peringatan Aktif</Text>
          {warningAlerts.map((alert) => (
            <Card
              key={alert.id}
              style={[styles.alertCard, { borderLeftColor: alert.color }]}>
              <LinearGradient
                colors={[alert.bgColor, "white"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.alertGradient}>
                <View style={styles.alertContent}>
                  <View style={styles.alertHeader}>
                    <View
                      style={[
                        styles.alertIconContainer,
                        { backgroundColor: `${alert.color}15` },
                      ]}>
                      <IconButton
                        icon={alert.icon}
                        iconColor={alert.color}
                        size={24}
                        style={styles.alertIcon}
                      />
                    </View>
                    <View style={styles.alertInfo}>
                      <View style={styles.alertTitleRow}>
                        <Text
                          style={[styles.alertLevel, { color: alert.color }]}>
                          {alert.level}
                        </Text>
                        <View
                          style={[
                            styles.urgencyBadge,
                            { backgroundColor: alert.color },
                          ]}>
                          <Text style={styles.urgencyText}>
                            {alert.urgency}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.alertTitle}>{alert.title}</Text>
                    </View>
                  </View>
                  <Text style={styles.alertDescription}>
                    {alert.description}
                  </Text>
                  <View style={styles.alertAction}>
                    <IconButton
                      icon='chevron-right'
                      iconColor={alert.color}
                      size={20}
                      style={styles.actionIcon}
                    />
                    <Text style={[styles.actionText, { color: alert.color }]}>
                      {alert.action}
                    </Text>
                  </View>
                </View>
              </LinearGradient>
            </Card>
          ))}
        </View>

        {/* Risk Factors */}
        <View style={styles.riskFactorsContainer}>
          <Text style={styles.sectionTitle}>Faktor Risiko</Text>
          <Card style={styles.riskFactorsCard}>
            <View style={styles.riskFactorsContent}>
              {riskFactors.map((item, index) => (
                <View key={index} style={styles.riskFactorItem}>
                  <View style={styles.riskFactorLeft}>
                    <View
                      style={[
                        styles.riskFactorIconContainer,
                        { backgroundColor: getRiskBgColor(item.risk) },
                      ]}>
                      <IconButton
                        icon={item.icon}
                        iconColor={item.color}
                        size={20}
                        style={styles.riskFactorIcon}
                      />
                    </View>
                    <View style={styles.riskFactorInfo}>
                      <Text style={styles.riskFactorName}>{item.factor}</Text>
                      <Text style={styles.riskFactorStatus}>
                        Status: {item.status}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.riskBadgeSmall,
                      { backgroundColor: `${item.color}15` },
                    ]}>
                    <Text
                      style={[
                        styles.riskBadgeSmallText,
                        { color: item.color },
                      ]}>
                      {item.risk}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Emergency Contacts */}
        <LinearGradient
          colors={["#FEF2F2", "#FEE2E2"]}
          style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <View style={styles.emergencyIconContainer}>
              <IconButton
                icon='phone-alert'
                iconColor='#DC2626'
                size={28}
                style={styles.emergencyIcon}
              />
            </View>
            <Text style={styles.emergencyTitle}>Kontak Darurat</Text>
          </View>
          <Text style={styles.emergencySubtitle}>
            Hubungi segera jika kondisi anak memburuk
          </Text>
          <View style={styles.contactsList}>
            {emergencyContacts.map((contact, index) => (
              <Card key={index} style={styles.contactCard}>
                <View style={styles.contactContent}>
                  <View style={styles.contactIconContainer}>
                    <IconButton
                      icon={contact.icon}
                      iconColor='#DC2626'
                      size={20}
                      style={styles.contactIcon}
                    />
                  </View>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    <Text style={styles.contactPhone}>{contact.phone}</Text>
                  </View>
                  <View style={styles.contactType}>
                    <Text style={styles.contactTypeText}>{contact.type}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </LinearGradient>

        {/* Next Steps */}
        <Card style={styles.nextStepsCard}>
          <View style={styles.nextStepsHeader}>
            <IconButton
              icon='clipboard-list'
              iconColor='#3B82F6'
              size={28}
              style={styles.nextStepsIcon}
            />
            <Text style={styles.nextStepsTitle}>Langkah Selanjutnya</Text>
          </View>
          <View style={styles.stepsList}>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>
                Buat janji dengan dokter anak dalam 24 jam
              </Text>
            </View>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>
                Siapkan catatan pertumbuhan dan riwayat makan anak
              </Text>
            </View>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>
                Mulai perbaikan pola makan sesuai panduan ahli gizi
              </Text>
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
    width: 200,
    height: 200,
    top: -100,
    left: -100,
  },
  circle2: {
    width: 160,
    height: 160,
    bottom: -80,
    right: -80,
  },
  circle3: {
    width: 120,
    height: 120,
    top: 60,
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
  notificationButton: {
    margin: 0,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  heroSection: {
    alignItems: "center",
    marginTop: 24,
    zIndex: 1,
    paddingHorizontal: 20,
  },
  heroIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  heroIcon: {
    margin: 0,
  },
  heroTitle: {
    fontSize: 24,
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
    marginBottom: 16,
  },
  riskBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  riskBadgeText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: -20,
  },
  quickStatsCard: {
    borderRadius: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  quickStatsContent: {
    flexDirection: "row",
    padding: 20,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "800",
    color: "#DC2626",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },
  alertsContainer: {
    marginBottom: 24,
  },
  alertCard: {
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderLeftWidth: 4,
    overflow: "hidden",
  },
  alertGradient: {
    padding: 20,
  },
  alertContent: {
    flex: 1,
  },
  alertHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  alertIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  alertIcon: {
    margin: 0,
  },
  alertInfo: {
    flex: 1,
  },
  alertTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  alertLevel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  urgencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  urgencyText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
  },
  alertDescription: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  alertAction: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIcon: {
    margin: 0,
    marginRight: 4,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
  },
  riskFactorsContainer: {
    marginBottom: 24,
  },
  riskFactorsCard: {
    borderRadius: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  riskFactorsContent: {
    padding: 20,
  },
  riskFactorItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  riskFactorLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  riskFactorIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  riskFactorIcon: {
    margin: 0,
  },
  riskFactorInfo: {
    flex: 1,
  },
  riskFactorName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  riskFactorStatus: {
    fontSize: 12,
    color: "#6B7280",
  },
  riskBadgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  riskBadgeSmallText: {
    fontSize: 12,
    fontWeight: "600",
  },
  emergencyCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },
  emergencyHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  emergencyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FEF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  emergencyIcon: {
    margin: 0,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#991B1B",
    flex: 1,
  },
  emergencySubtitle: {
    fontSize: 14,
    color: "#B91C1C",
    marginBottom: 16,
    lineHeight: 20,
  },
  contactsList: {
    gap: 8,
  },
  contactCard: {
    borderRadius: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  contactContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  contactIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#FEF2F2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  contactIcon: {
    margin: 0,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 14,
    color: "#DC2626",
    fontWeight: "600",
  },
  contactType: {
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  contactTypeText: {
    fontSize: 12,
    color: "#DC2626",
    fontWeight: "500",
  },
  nextStepsCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  nextStepsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  nextStepsIcon: {
    margin: 0,
    marginRight: 12,
  },
  nextStepsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    flex: 1,
  },
  stepsList: {
    gap: 16,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  stepText: {
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
    flex: 1,
  },
  bottomSpacing: {
    height: 40,
  },
});
