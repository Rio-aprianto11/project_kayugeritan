import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  FlatList,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const slides = [
  {
    key: "1",
    image: require("../assets/tumbuhkembang.png"),
    title: "Pantau Tumbuh Kembang Anak",
    description: "Catat berat badan, tinggi badan, dan lainnya dengan mudah.",
  },
  {
    key: "2",
    image: require("../assets/imunisasi.png"),
    title: "Jadwal Imunisasi Lengkap",
    description: "Ingatkan imunisasi tepat waktu untuk si kecil.",
  },
  {
    key: "3",
    image: require("../assets/parenting.png"),
    title: "Konsultasi Parenting",
    description: "Terhubung dengan tenaga profesional kapan saja.",
  },
];

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  // ⏱️ Auto slide logic
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;

      // Delay agar animasi scroll terasa smooth
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });

      setCurrentIndex(nextIndex);
    }, 3000); // ubah ke 4000ms agar jeda antar slide lebih lambat

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      <Animated.FlatList
        contentContainerStyle={styles.flatListContainer}
        data={slides}
        ref={flatListRef}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true, listener: handleScroll }
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.9, 1, 0.9],
            extrapolate: "clamp",
          });

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              style={[styles.slide, { transform: [{ scale }], opacity }]}>
              <Image
                source={item.image}
                style={styles.image}
                resizeMode='contain'
              />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.description}</Text>
            </Animated.View>
          );
        }}
      />

      <View style={styles.dotsContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.dotActive]}
          />
        ))}
      </View>

      <View style={styles.buttonBoarding}>
        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => navigation.navigate("Login" as never)}>
          <Text style={styles.buttonPrimaryText}>Masuk</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => navigation.navigate("Register" as never)}>
          <Text style={styles.buttonSecondaryText}>Daftar Akun Baru</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 40,
  },
  flatListContainer: {
    flexGrow: 1,
  },
  slide: {
    width: width,
    alignItems: "center",
    paddingHorizontal: 30,
    justifyContent: "center",
  },
  image: {
    height: 200,
    marginTop: 60,
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 20,
  },
  dotsContainer: {
    flexDirection: "row",
    marginBottom: 30,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: "#007AFF",
    width: 20,
  },
  buttonPrimary: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    width: width * 0.8,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonPrimaryText: {
    color: "#fff",
    fontWeight: "bold",
  },
  buttonSecondary: {
    borderColor: "#007AFF",
    borderWidth: 1,
    paddingVertical: 12,
    width: width * 0.8,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonSecondaryText: {
    color: "#007AFF",
    fontWeight: "bold",
  },
  buttonBoarding: {
    paddingBottom: 30,
  },
});
