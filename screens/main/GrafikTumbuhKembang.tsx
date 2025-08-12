import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton, Surface, Card } from "react-native-paper";
import Constants from "expo-constants";

import BottomNavigation from "../../navigation/BottomNavigation";
import BackButton from "../../navigation/BackButton";

const screenWidth = Dimensions.get("window").width;

const chartConfig = {
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  color: (opacity = 1) => `rgba(80, 169, 241, ${opacity})`,
  labelColor: () => "#666",
  strokeWidth: 3,
  propsForDots: {
    r: "5",
    strokeWidth: "2",
    stroke: "#50a9f1",
  },
  propsForBackgroundLines: {
    strokeDasharray: "",
    stroke: "#e0e0e0",
  },
  decimalPlaces: 1,
};

const chartData = {
  beratBadan: {
    key: "BB",
    title: "Berat Badan",
    icon: "scale-balance",
    color: "#4CAF50",
    unit: "kg",
    data: {
      labels: ["0bl", "3bl", "6bl", "9bl", "12bl", "15bl", "16bl", "18bl"],
      datasets: [
        {
          data: [0.5, 0.2, 2.4, 4.8, 8.5, 9.2, 9.5, 10.0, 10.5],
          color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        },
      ],
    },
    status: "Normal",
    statusColor: "#4CAF50",
    insight:
      "Pertumbuhan berat badan anak Anda dalam rentang normal dan sehat.",
  },
  tinggiBadan: {
    key: "TB",
    title: "Tinggi Badan",
    icon: "human-male-height",
    color: "#2196F3",
    unit: "cm",
    data: {
      labels: ["0bl", "3bl", "6bl", "9bl", "12bl", "15bl"],
      datasets: [
        {
          data: [50, 58, 65, 70, 74, 77],
          color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
        },
      ],
    },
    status: "Normal",
    statusColor: "#2196F3",
    insight: "Tinggi badan anak berkembang dengan baik sesuai usianya.",
  },
  lingkarKepala: {
    key: "LK",
    title: "Lingkar Kepala",
    icon: "head-outline",
    color: "#FF9800",
    unit: "cm",
    data: {
      labels: ["0bl", "3bl", "6bl", "9bl", "12bl", "15bl"],
      datasets: [
        {
          data: [34, 38, 40, 42, 44, 45],
          color: (opacity = 1) => `rgba(255, 152, 0, ${opacity})`,
        },
      ],
    },
    status: "Normal",
    statusColor: "#FF9800",
    insight: "Lingkar kepala menunjukkan perkembangan otak yang sehat.",
  },
};

export default function GrafikTumbuhKembang() {
  const [selectedChart, setSelectedChart] =
    useState<keyof typeof chartData>("beratBadan");
  const currentData = chartData[selectedChart];

  const renderTabButton = (
    key: keyof typeof chartData,
    data: typeof chartData.beratBadan
  ) => (
    <TouchableOpacity
      key={key}
      style={[
        styles.tabButton,
        selectedChart === key && { backgroundColor: data.color },
      ]}
      onPress={() => setSelectedChart(key)}>
      <IconButton
        icon={data.icon}
        size={20}
        iconColor={selectedChart === key ? "white" : data.color}
        style={{ margin: 0 }}
      />
      <Text
        style={[
          styles.tabText,
          { color: selectedChart === key ? "white" : data.color },
        ]}>
        {data.key}
      </Text>
    </TouchableOpacity>
  );

  const getLatestValue = () => {
    const datasets = currentData.data.datasets[0].data;
    return datasets[datasets.length - 1];
  };

  const getGrowthTrend = () => {
    const datasets = currentData.data.datasets[0].data;
    const lastTwo = datasets.slice(-2);
    const growth = lastTwo[1] - lastTwo[0];
    return growth > 0 ? "increase" : growth < 0 ? "decrease" : "stable";
  };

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
        </View>

        <View style={styles.headerContent}>
          <BackButton style={styles.backButton} />
          <Text style={styles.headerTitle}>Grafik Tumbuh</Text>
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

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          {Object.entries(chartData).map(([key, data]) =>
            renderTabButton(key as keyof typeof chartData, data)
          )}
        </View>
        {/* Current Stats Card */}
        <Card style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <View style={styles.statsLeft}>
              <IconButton
                icon={currentData.icon}
                size={32}
                iconColor='white'
                style={[
                  styles.statsIcon,
                  { backgroundColor: currentData.color },
                ]}
              />
              <View style={styles.statsText}>
                <Text style={styles.statsTitle}>{currentData.title}</Text>
                <Text style={styles.statsSubtitle}>Pengukuran Terakhir</Text>
              </View>
            </View>
            <View style={styles.statsRight}>
              <Text style={styles.statsValue}>
                {getLatestValue()} {currentData.unit}
              </Text>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: `${currentData.statusColor}20` },
                ]}>
                <Text
                  style={[
                    styles.statusText,
                    { color: currentData.statusColor },
                  ]}>
                  {currentData.status}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.trendContainer}>
            <IconButton
              icon={
                getGrowthTrend() === "increase"
                  ? "trending-up"
                  : getGrowthTrend() === "decrease"
                  ? "trending-down"
                  : "trending-neutral"
              }
              size={16}
              iconColor={
                getGrowthTrend() === "increase"
                  ? "#4CAF50"
                  : getGrowthTrend() === "decrease"
                  ? "#F44336"
                  : "#FF9800"
              }
              style={styles.trendIcon}
            />
            <Text style={styles.insightText}>{currentData.insight}</Text>
          </View>
        </Card>
        {/* Chart Card */}
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Grafik {currentData.title}</Text>
            <Text style={styles.chartPeriod}>6 Bulan Terakhir</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.chartContainer}>
              <LineChart
                data={{
                  ...currentData.data,
                  datasets: [
                    {
                      ...currentData.data.datasets[0],
                      color: (opacity = 1) =>
                        `${currentData.color}${Math.round(opacity * 255)
                          .toString(16)
                          .padStart(2, "0")}`,
                    },
                  ],
                }}
                width={screenWidth} // Keep the width fixed to the screen width
                height={240}
                yAxisSuffix={currentData.unit}
                chartConfig={{
                  ...chartConfig,
                  color: (opacity = 1) =>
                    `${currentData.color}${Math.round(opacity * 255)
                      .toString(16)
                      .padStart(2, "0")}`,
                  propsForDots: {
                    ...chartConfig.propsForDots,
                    stroke: currentData.color,
                  },
                }}
                bezier
                style={styles.chart}
              />
            </View>
          </ScrollView>
        </Card>
        {/* Growth Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Ringkasan Pertumbuhan</Text>
          <View style={styles.summaryGrid}>
            {Object.entries(chartData).map(([key, data]) => {
              const latestValue =
                data.data.datasets[0].data[
                  data.data.datasets[0].data.length - 1
                ];
              return (
                <View key={key} style={styles.summaryItem}>
                  <IconButton
                    icon={data.icon}
                    size={20}
                    iconColor={data.color}
                    style={[
                      styles.summaryIcon,
                      { backgroundColor: `${data.color}15` },
                    ]}
                  />
                  <Text style={styles.summaryLabel}>{data.title}</Text>
                  <Text style={styles.summaryValue}>
                    {latestValue} {data.unit}
                  </Text>
                  <Text
                    style={[styles.summaryStatus, { color: data.statusColor }]}>
                    {data.status}
                  </Text>
                </View>
              );
            })}
          </View>
        </Card>
      </ScrollView>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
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
    marginTop: -12,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 20,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabText: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 4,
  },
  statsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  statsLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  statsIcon: {
    margin: 0,
    marginRight: 12,
    borderRadius: 12,
  },
  statsText: {
    flex: 1,
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  statsSubtitle: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  statsRight: {
    alignItems: "flex-end",
  },
  statsValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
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
  trendContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  trendIcon: {
    margin: 0,
    marginRight: 8,
  },
  insightText: {
    fontSize: 14,
    color: "#666",
    flex: 1,
  },
  chartCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  chartHeader: {
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  chartPeriod: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  chartContainer: {
    alignItems: "center",
  },
  chart: {
    borderRadius: 12,
  },
  summaryCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  summaryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  summaryItem: {
    width: "31%",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    marginBottom: 8,
  },
  summaryIcon: {
    margin: 0,
    marginBottom: 8,
    borderRadius: 8,
  },
  summaryLabel: {
    fontSize: 11,
    color: "#666",
    textAlign: "center",
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 2,
  },
  summaryStatus: {
    fontSize: 10,
    fontWeight: "600",
  },
});
