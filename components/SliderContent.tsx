import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Image,
  FlatList,
  Dimensions,
  StyleSheet,
  ViewToken,
  Animated,
} from "react-native";

const { width } = Dimensions.get("window");

type SliderItem = {
  id: string;
  image: any;
};

const sliderItems: SliderItem[] = [
  { id: "1", image: require("../assets/banner-content/image1.jpg") },
  { id: "2", image: require("../assets/banner-content/image2.jpg") },
  { id: "3", image: require("../assets/banner-content/image3.jpg") },
];

export default function SliderContent(): React.ReactElement {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewRef = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    }
  );

  // Initial positioning setelah component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: 0,
        animated: false,
        viewPosition: 0.5,
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Auto scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIsAutoScrolling(true);
      const nextIndex = (currentIndex + 1) % sliderItems.length;
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
        viewPosition: 0.5,
      });

      // Reset flag setelah animasi selesai
      setTimeout(() => setIsAutoScrolling(false), 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={styles.wrapper}>
      <FlatList
        ref={flatListRef}
        data={sliderItems}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        decelerationRate='fast'
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        onScrollBeginDrag={() => setIsAutoScrolling(false)} // Stop auto scroll saat manual gesture
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Image source={item.image} style={styles.image} />
          </View>
        )}
      />

      <View style={styles.dotsContainer}>
        {sliderItems.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    alignItems: "center",
  },
  slide: {
    width: width, // Full width sesuai layar
    alignItems: "center", // Supaya isi di tengah
    justifyContent: "center", // Tambahan untuk center vertical
  },
  image: {
    width: width * 0.9, // Gambar sedikit lebih kecil dari layar
    height: 180,
    resizeMode: "cover",
    borderRadius: 12,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#42A5F5",
    width: 30,
    height: 10,
    borderRadius: 5,
  },
});
