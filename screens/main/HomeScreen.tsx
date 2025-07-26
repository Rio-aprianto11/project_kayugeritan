import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  StatusBar,
  Dimensions,
} from "react-native";
import {
  Card,
  Title,
  Paragraph,
  Button,
  Avatar,
  IconButton,
  Surface,
  Chip,
} from "react-native-paper";

const { width } = Dimensions.get("window");

const HomeScreen = () => {
  const menuItems = [
    { icon: "shield-check", title: "Jadwal\nVaksin", color: "#4FC3F7" },
    { icon: "chart-bar", title: "Grafik\nTumbuh", color: "#66BB6A" },
    { icon: "puzzle", title: "Tahapan\nKembang", color: "#FFB74D" },
    { icon: "information", title: "Info\nProduk", color: "#4DB6AC" },
    { icon: "baby-face", title: "Resep\nMPASI", color: "#81C784" },
    { icon: "book-open-variant", title: "Artikel", color: "#7986CB" },
  ];

  const serviceCards = [
    {
      title: "Booking Vaksin",
      icon: "calendar-plus",
      badge: "PROMO",
      badgeColor: "#FF5722",
    },
    {
      title: "Chat Dokter",
      icon: "chat-processing",
      badge: null,
    },
    {
      title: "Voucher Layanan",
      icon: "ticket-percent",
      badge: "BARU",
      badgeColor: "#FF9800",
    },
    {
      title: "Parenthood Institute",
      icon: "school",
      badge: null,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor='#42A5F5' barStyle='light-content' />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.greeting}>Hai Maryati</Text>
          <View style={styles.headerIcons}>
            <IconButton icon='bell' iconColor='white' size={20} />
            <IconButton icon='image' iconColor='white' size={20} />
            <IconButton icon='account-circle' iconColor='white' size={20} />
          </View>
        </View>

        <Text style={styles.profileTitle}>Profil Anak</Text>

        {/* Profile Section - Fixed Layout */}
        <View style={styles.profileContainer}>
          {/* Main Profile Card */}
          <View style={styles.mainProfileCard}>
            <View style={styles.profileRow}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>A</Text>
              </View>
              <View style={styles.profileTextContainer}>
                <Text style={styles.childName}>Ahmad</Text>
                <Text style={styles.childAge}>7 tahun 1 bulan</Text>
              </View>
              <IconButton
                icon='chevron-right'
                iconColor='#666'
                size={24}
                style={styles.chevronIcon}
              />
            </View>
          </View>

          {/* Add Profile Card */}
          <View style={styles.addProfileCardContainer}>
            <View style={styles.addIconCircle}>
              <IconButton
                icon='plus'
                iconColor='white'
                size={20}
                style={styles.plusIcon}
              />
            </View>
            <Text style={styles.addText}>Tambah Profil{"\n"}Anak</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Menu Grid */}
        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <Surface key={index} style={styles.menuItem}>
              <IconButton
                icon={item.icon}
                iconColor={item.color}
                size={28}
                style={{ margin: 0 }}
              />
              <Text style={styles.menuText}>{item.title}</Text>
            </Surface>
          ))}
        </View>

        {/* Service Cards */}
        <View style={styles.serviceGrid}>
          {serviceCards.map((service, index) => (
            <Card key={index} style={styles.serviceCard}>
              <Card.Content style={styles.serviceContent}>
                {service.badge && (
                  <Chip
                    style={[
                      styles.badge,
                      { backgroundColor: service.badgeColor },
                    ]}
                    textStyle={styles.badgeText}>
                    {service.badge}
                  </Chip>
                )}
                <IconButton
                  icon={service.icon}
                  iconColor='#42A5F5'
                  size={32}
                  style={{ margin: 0 }}
                />
                <Text style={styles.serviceTitle}>{service.title}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Promotion Banner */}
        <Card style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <View style={styles.promoLeft}>
              <View style={styles.promoHeader}>
                <Text style={styles.primaKuText}>PrimaKu</Text>
              </View>
              <Text style={styles.promoTitle}>Vaksin PCV di PrimaKu!</Text>
              <Text style={styles.promoSubtitle}>
                Bayarnya Ringan,{"\n"}Lindungannya Panjang
              </Text>
              <Text style={styles.promoDescription}>
                Bayar lebih hemat untuk perlindungan yang kuat
              </Text>

              <View style={styles.discountContainer}>
                <Text style={styles.discountLabel}>DISKON</Text>
                <Text style={styles.discountAmount}>100K</Text>
                <Text style={styles.holidayOffer}>HOLIDAY 100</Text>
              </View>

              <Text style={styles.installmentText}>
                Cicilan 0% tenor hingga 6 Bulan
              </Text>

              <Text style={styles.bookingText}>Booking Vaksin di PrimaKu!</Text>

              <View style={styles.contactContainer}>
                <IconButton
                  icon='whatsapp'
                  iconColor='#25D366'
                  size={16}
                  style={{ margin: 0, padding: 0 }}
                />
                <Text style={styles.contactNumber}>0877-8688-8817</Text>
              </View>
            </View>

            <View style={styles.promoRight}>
              <Image
                source={{
                  uri: "https://via.placeholder.com/120x150/E3F2FD/42A5F5?text=Family",
                }}
                style={styles.familyImage}
                resizeMode='cover'
              />
            </View>
          </View>
        </Card>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <Text style={styles.bottomTitle}>Nikmati Layanan Hemat!</Text>
          <Button mode='text' textColor='#42A5F5'>
            Lihat Semua
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#42A5F5",
    paddingTop: 10,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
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
    fontSize: 18,
    color: "white",
    marginBottom: 16,
    fontWeight: "500",
    paddingHorizontal: 16,
  },

  // Fixed Profile Section Styles
  profileContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    height: 100, // Fixed height
  },
  mainProfileCard: {
    flex: 2.5,
    backgroundColor: "white",
    borderRadius: 12,
    marginRight: 8,
    justifyContent: "center",
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#42A5F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  profileTextContainer: {
    flex: 1,
  },
  childName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 2,
  },
  childAge: {
    fontSize: 14,
    color: "#666",
  },
  chevronIcon: {
    margin: 0,
  },

  // Add Profile Card Styles
  addProfileCardContainer: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 12,
    marginLeft: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
  },
  addIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#42A5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  plusIcon: {
    margin: 0,
  },
  addText: {
    fontSize: 11,
    color: "#666",
    textAlign: "center",
    lineHeight: 14,
  },

  // Rest of the styles remain the same
  content: {
    flex: 1,
    padding: 16,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  menuItem: {
    width: (width - 48) / 3,
    alignItems: "center",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 2,
  },
  menuText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
    color: "#333",
    lineHeight: 16,
  },
  serviceGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  serviceCard: {
    width: (width - 48) / 2,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 2,
  },
  serviceContent: {
    alignItems: "center",
    padding: 16,
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 10,
    color: "white",
    fontWeight: "bold",
  },
  serviceTitle: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    color: "#333",
    fontWeight: "500",
  },
  promoBanner: {
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: "#7B1FA2",
    elevation: 4,
  },
  promoContent: {
    flexDirection: "row",
    padding: 16,
  },
  promoLeft: {
    flex: 2,
    paddingRight: 16,
  },
  promoHeader: {
    marginBottom: 8,
  },
  primaKuText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  promoTitle: {
    color: "white",
    fontSize: 14,
    marginBottom: 4,
  },
  promoSubtitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  promoDescription: {
    color: "white",
    fontSize: 12,
    marginBottom: 12,
  },
  discountContainer: {
    backgroundColor: "white",
    borderRadius: 8,
    padding: 8,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  discountLabel: {
    fontSize: 10,
    color: "#7B1FA2",
    fontWeight: "bold",
  },
  discountAmount: {
    fontSize: 18,
    color: "#7B1FA2",
    fontWeight: "bold",
  },
  holidayOffer: {
    fontSize: 10,
    color: "#7B1FA2",
    fontWeight: "bold",
  },
  installmentText: {
    color: "white",
    fontSize: 10,
    marginBottom: 12,
  },
  bookingText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  contactContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  contactNumber: {
    color: "white",
    fontSize: 12,
    marginLeft: 4,
  },
  promoRight: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  familyImage: {
    width: 100,
    height: 120,
    borderRadius: 8,
  },
  bottomSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  bottomTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
});

export default HomeScreen;
