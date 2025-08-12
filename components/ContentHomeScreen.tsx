import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
} from "react-native";

const threads = [
  {
    id: "1",
    nama: "Maryati",
    role: "Pos 1",
    description:
      "MomDad punya keluhan, kekhawatiran anak saya kok susah banget kalau disuruh tidur di malam hari, apa yang harus dilakukan?",
    icon: require("../assets/img/baby.jpg"),
    likeCount: 12686,
    commentCount: 5815,
  },
  {
    id: "2",
    nama: "Siti",
    role: "Pos 3",
    description:
      "BB anak seret bikin mumet ini bun, disuruh makan ini itu, tapi anaknya maunya yang itu itu aja, gimana ya?",
    icon: require("../assets/img/baby.jpg"),
    likeCount: 5394,
    commentCount: 3449,
  },
  {
    id: "3",
    nama: "Aminah",
    role: "Pos 4",
    description:
      "BB anak seret bikin mumet ini bun, disuruh makan ini itu, tapi anaknya maunya yang itu itu aja, gimana ya?",
    icon: require("../assets/img/baby.jpg"),
    likeCount: 5394,
    commentCount: 3449,
  },
];

const articles = [
  {
    id: "1",
    category: "Anak Kurus",
    title: "Anak 'Kurus Sehat' & Kurang Gizi...",
    image: require("../assets/img/baby.jpg"),
  },
  {
    id: "2",
    category: "Memandikan Bayi",
    title: "Hindari Lakukan 5 Hal saat Memandikan...",
    image: require("../assets/img/baby.jpg"),
  },
  {
    id: "3",
    category: "Meningkatkan Nafsu Makan",
    title: "Hindari Lakukan 5 Hal saat meningkatkan nafsu makan...",
    image: require("../assets/img/baby.jpg"),
  },
];

const HomeContent = () => {
  return (
    <View>
      {/* THREAD CONTAINER */}
      <View style={styles.threadContainer}>
        <View style={styles.threadInner}>
          <View style={styles.headerRow}>
            <Text style={styles.sectionTitle}>Curhatan Posyandu</Text>
            <Text style={styles.linkText}>Lihat Semua</Text>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={threads}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.threadCard}>
                <View style={styles.threadHeader}>
                  <Image source={item.icon} style={styles.profileIcon} />
                  <View>
                    <Text style={styles.threadAuthor}>{item.nama}</Text>
                    <Text style={styles.threadRole}>{item.role}</Text>
                  </View>
                </View>

                <View style={styles.threadContent}>
                  <Text style={styles.threadDesc}>{item.description}</Text>
                </View>

                <View style={styles.threadFooter}>
                  <Text style={styles.footerText}>❤️ {item.likeCount}</Text>
                  <Text style={styles.footerText}>💬 {item.commentCount}</Text>
                </View>
              </View>
            )}
          />
        </View>
      </View>

      {/* ARTIKEL CONTAINER */}
      <View style={styles.articleContainer}>
        <View style={styles.innerContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.sectionTitle}>Rekomendasi Artikel</Text>
            <Text style={styles.linkText}>Lihat Semua</Text>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={articles}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.articleCard}>
                <Image source={item.image} style={styles.articleImage} />
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.category}</Text>
                </View>
                <Text style={styles.articleTitle}>{item.title}</Text>
              </View>
            )}
          />
        </View>
      </View>
    </View>
  );
};

export default HomeContent;

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  // THREAD SECTION
  threadContainer: {
    backgroundColor: "#E3F2FD",
    width: width, // full lebar layar
    paddingVertical: 20,
    marginHorizontal: -16, // jarak ke artikelContainer
  },
  threadInner: {
    paddingHorizontal: 16,
  },

  // ARTIKEL SECTION
  articleContainer: {
    width: width,
    paddingVertical: 50,
    marginHorizontal: -16,
    marginBottom: 20,
  },
  innerContainer: {
    paddingHorizontal: 16,
    borderStartColor: "#fff",
  },

  // HEADER BAR
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  linkText: {
    color: "#4585F4",
    fontWeight: "600",
  },

  // THREAD CARD
  threadCard: {
    width: width * 0.5,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
    flexDirection: "column", // ⬅️ Tambah ini
    justifyContent: "space-between", // ⬅️ Pastikan konten atas dan bawah terpisah
    height: 230, // ⬅️ Atur tinggi tetap agar layout stabil
  },
  threadHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  profileIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
  },
  threadAuthor: {
    fontWeight: "600",
  },
  threadRole: {
    fontSize: 12,
    color: "#888",
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#E5F0FF",
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  badgeText: {
    fontSize: 12,
    color: "#3C7DFF",
    fontWeight: "500",
  },

  threadDesc: {
    color: "#444",
    fontSize: 13,
    marginBottom: 8,
    marginTop: 0,
  },
  threadContent: {
    flexGrow: 1,
  },

  threadFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  footerText: {
    fontSize: 12,
    color: "#777",
  },

  // ARTICLE CARD
  articleCard: {
    width: width * 0.4,
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  articleImage: {
    width: "100%",
    height: 150,
  },
  articleTitle: {
    fontSize: 13,
    fontWeight: "500",
    padding: 10,
    paddingTop: 4,
  },
});
