import React from "react";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../types";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { IconButton } from "react-native-paper";
import Constants from "expo-constants";

const { width } = Dimensions.get("window");

type Article = {
  id: string;
  title: string;
  image: any;
  excerpt: string;
  readTime: string;
  category: string;
  content: string;
  author: string;
  publishDate: string;
};

const DATA: Article[] = [
  {
    id: "1",
    title: "Pentingnya Gizi Seimbang untuk Anak",
    image: require("../../assets/img/baby.jpg"),
    excerpt:
      "Memahami nutrisi yang tepat untuk mendukung tumbuh kembang optimal anak Anda",
    readTime: "5 min",
    category: "Nutrisi",
    content: `
      Gizi seimbang merupakan fondasi utama untuk tumbuh kembang anak yang optimal. Pada masa golden age (0-2 tahun), kebutuhan nutrisi anak sangat krusial untuk perkembangan otak dan fisiknya.
      
      Komponen gizi seimbang yang dibutuhkan anak meliputi:
      
      1. Karbohidrat kompleks sebagai sumber energi utama
      2. Protein hewani dan nabati untuk pertumbuhan sel
      3. Lemak sehat untuk perkembangan otak
      4. Vitamin dan mineral untuk metabolisme tubuh
      5. Serat untuk kesehatan pencernaan
      
      Tips praktis memenuhi gizi seimbang:
      - Berikan makanan bervariasi setiap hari
      - Pastikan porsi sesuai dengan usia anak
      - Hindari makanan tinggi gula dan garam
      - Sediakan buah dan sayur dalam setiap makan
      - Berikan ASI eksklusif hingga 6 bulan
      
      Dengan memperhatikan gizi seimbang sejak dini, Anda memberikan investasi terbaik untuk masa depan anak.
    `,
    author: "Dr. Sarah Nutritionist",
    publishDate: "15 Januari 2024",
  },
  {
    id: "2",
    title: "Tips Mencegah Stunting Sejak Dini",
    image: require("../../assets/img/baby.jpg"),
    excerpt:
      "Langkah preventif yang efektif untuk mencegah stunting pada anak Indonesia",
    readTime: "7 min",
    category: "Kesehatan",
    content: `
      Stunting adalah kondisi gagal tumbuh pada anak yang disebabkan oleh kekurangan gizi kronis. Indonesia masih menghadapi tantangan stunting yang cukup tinggi, namun dapat dicegah dengan langkah yang tepat.
      
      Penyebab utama stunting:
      
      1. Kekurangan gizi pada 1000 hari pertama kehidupan
      2. Infeksi berulang pada masa balita
      3. Sanitasi dan kebersihan yang buruk
      4. Kurangnya akses terhadap makanan bergizi
      5. Praktik pemberian makan yang tidak tepat
      
      Cara mencegah stunting:
      
      - Berikan ASI eksklusif 6 bulan pertama
      - MPASI bergizi lengkap mulai usia 6 bulan
      - Imunisasi lengkap sesuai jadwal
      - Jaga kebersihan lingkungan dan personal hygiene
      - Pantau pertumbuhan anak secara rutin
      - Konsultasi dengan tenaga kesehatan
      
      Pencegahan stunting adalah tanggung jawab bersama untuk menciptakan generasi Indonesia yang sehat dan cerdas.
    `,
    author: "dr. Ahmad Pediatri",
    publishDate: "10 Januari 2024",
  },
  {
    id: "3",
    title: "Menu MPASI Sehat dan Praktis",
    image: require("../../assets/img/baby.jpg"),
    excerpt:
      "Resep MPASI bergizi tinggi yang mudah dibuat di rumah untuk si kecil",
    readTime: "6 min",
    category: "Resep",
    content: `
      Makanan Pendamping ASI (MPASI) adalah makanan pertama bayi selain ASI. Memulai MPASI yang tepat sangat penting untuk mendukung tumbuh kembang optimal.
      
      Prinsip MPASI yang baik:
      
      1. Tepat waktu: dimulai usia 6 bulan
      2. Tepat jumlah: porsi sesuai usia
      3. Tepat frekuensi: 2-3x sehari
      4. Tepat cara: responsif feeding
      5. Tepat kebersihan: higienis dalam penyajian
      
      Menu MPASI 6-8 bulan:
      
      - Bubur beras + sayuran + protein
      - Puree buah tunggal (pisang, alpukat, pepaya)
      - Bubur ayam kampung dengan wortel
      - Tim saring ikan salmon dengan brokoli
      
      Menu MPASI 9-11 bulan:
      
      - Nasi tim dengan lauk lengkap
      - Finger food: wortel rebus, brokoli kukus
      - Bubur kacang hijau dengan santan
      - Omelet sayur dengan keju
      
      Tips sukses MPASI:
      - Perkenalkan satu jenis makanan baru setiap 3 hari
      - Variasikan tekstur sesuai perkembangan anak
      - Buat suasana makan yang menyenangkan
      - Sabar menghadapi anak yang susah makan
      
      Dengan perencanaan yang baik, MPASI dapat menjadi pengalaman yang menyenangkan untuk anak dan orang tua.
    `,
    author: "Chef Maya Kuliner Bayi",
    publishDate: "8 Januari 2024",
  },
];

type ArtikelScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Artikel"
>;

interface ArtikelScreenProps {
  navigation: ArtikelScreenNavigationProp;
}

const ArtikelScreen: React.FC<ArtikelScreenProps> = ({ navigation }) => {
  const handleArticlePress = (item: Article) => {
    navigation.navigate("ArticleDetail", { article: item });
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.statusBarWhite} />
      <LinearGradient
        colors={["#50a9f1ff", "#085da8ff"]}
        style={styles.headerGradient}>
        <Text style={styles.headerTitle}>Artikel Kesehatan Anak</Text>
        <Text style={styles.headerSubtitle}>
          Informasi terpercaya untuk tumbuh kembang optimal
        </Text>
      </LinearGradient>
    </View>
  );

  const renderItem = ({ item }: { item: Article }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleArticlePress(item)}
      activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        <Image source={item.image} style={styles.image} />
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.cardExcerpt} numberOfLines={2}>
          {item.excerpt}
        </Text>

        <View style={styles.cardFooter}>
          <View style={styles.metaInfo}>
            <IconButton
              icon='clock-outline'
              size={14}
              iconColor='#666'
              style={styles.iconButton}
            />
            <Text style={styles.readTime}>{item.readTime}</Text>
          </View>
          <View style={styles.readMoreContainer}>
            <Text style={styles.readMore}>Baca Selengkapnya</Text>
            <IconButton
              icon='arrow-right'
              size={16}
              iconColor='#085da8ff'
              style={styles.iconButton}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

// Article Detail Screen Component
type ArticleDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  "ArticleDetail"
>;
type ArticleDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "ArticleDetail"
>;

interface ArticleDetailScreenProps {
  route: ArticleDetailScreenRouteProp;
  navigation: ArticleDetailScreenNavigationProp;
}

export const ArticleDetailScreen: React.FC<ArticleDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { article } = route.params;

  return (
    <SafeAreaView style={styles.detailContainer} edges={["top"]}>
      <StatusBar barStyle='dark-content' backgroundColor='#fff' />

      {/* Header */}
      <View style={styles.detailHeader}>
        <IconButton
          icon='arrow-left'
          size={24}
          iconColor='#333'
          onPress={() => navigation.goBack()}
          style={styles.headerIconButton}
        />
        <Text style={styles.detailHeaderTitle}>Artikel</Text>
        <IconButton
          icon='share'
          size={24}
          iconColor='#333'
          style={styles.headerIconButton}
        />
      </View>

      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View>
            {/* Hero Image */}
            <View style={styles.heroImageContainer}>
              <Image source={article.image} style={styles.heroImage} />
              <LinearGradient
                colors={["transparent", "rgba(0,0,0,0.5)"]}
                style={styles.imageOverlay}
              />
              <View style={styles.heroContent}>
                <View style={styles.detailCategoryBadge}>
                  <Text style={styles.detailCategoryText}>
                    {article.category}
                  </Text>
                </View>
              </View>
            </View>

            {/* Article Content */}
            <View style={[styles.articleContent, { paddingTop: 16 }]}>
              <Text style={styles.articleTitle}>{article.title}</Text>

              <View style={styles.articleMeta}>
                <View style={styles.authorInfo}>
                  <IconButton
                    icon='account-outline'
                    size={16}
                    iconColor='#666'
                    style={styles.iconButton}
                  />
                  <Text style={styles.authorName}>{article.author}</Text>
                </View>
                <View style={styles.publishInfo}>
                  <IconButton
                    icon='clock-outline'
                    size={16}
                    iconColor='#666'
                    style={styles.iconButton}
                  />
                  <Text style={styles.publishDate}>{article.publishDate}</Text>
                  <Text style={styles.readTimeDetail}>
                    {" "}
                    • {article.readTime}
                  </Text>
                </View>
              </View>

              <Text style={styles.articleExcerpt}>{article.excerpt}</Text>

              <View style={styles.contentDivider} />

              <Text style={styles.articleBody}>{article.content}</Text>
            </View>
          </View>
        )}
        data={[]}
        renderItem={() => null}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    // marginBottom dihilangkan agar header tidak menambah jarak vertikal berlebih
  },
  statusBarWhite: {
    height: Constants.statusBarHeight,
    backgroundColor: "#fff",
    width: "100%",
    zIndex: 10,
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    opacity: 0.9,
  },
  listContainer: {
    paddingBottom: 100, // beri jarak cukup agar bottom navigation tidak tertutup
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: "hidden",
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
  },
  categoryBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#085da8ff",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    lineHeight: 24,
  },
  cardExcerpt: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  readTime: {
    fontSize: 12,
    color: "#666",
    marginLeft: 4,
  },
  readMoreContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  readMore: {
    fontSize: 14,
    color: "#085da8ff",
    fontWeight: "600",
    marginRight: 4,
  },
  separator: {
    height: 16,
  },
  iconButton: {
    margin: 0,
    padding: 0,
    minWidth: "auto",
    height: "auto",
  },
  headerIconButton: {
    margin: 0,
  },

  // Detail Screen Styles
  detailContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  detailHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  detailHeaderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  heroImageContainer: {
    position: "relative",
    height: 250,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  heroContent: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  detailCategoryBadge: {
    backgroundColor: "#085da8ff",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: "flex-start",
  },
  detailCategoryText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  articleContent: {
    padding: 20,
  },
  articleTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    lineHeight: 32,
    marginBottom: 16,
  },
  articleMeta: {
    marginBottom: 16,
  },
  authorInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  authorName: {
    fontSize: 14,
    color: "#666",
    marginLeft: 6,
    fontWeight: "500",
  },
  publishInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  publishDate: {
    fontSize: 14,
    color: "#666",
    marginLeft: 6,
  },
  readTimeDetail: {
    fontSize: 14,
    color: "#666",
  },
  articleExcerpt: {
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
    marginBottom: 20,
    fontStyle: "italic",
  },
  contentDivider: {
    height: 2,
    backgroundColor: "#085da8ff",
    width: 50,
    marginBottom: 20,
  },
  articleBody: {
    fontSize: 16,
    color: "#333",
    lineHeight: 26,
    textAlign: "justify",
  },
});

export default ArtikelScreen;
