import SectionTrip from '@/components/section-trip/section-trip';
import { tripDetails } from '@/dummy';
import { AntDesign } from '@expo/vector-icons';
import {
  RelativePathString,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import styles from './styles';

const AnimatedImage = Animated.createAnimatedComponent(Image);

export default function TripDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const trip = tripDetails[id as keyof typeof tripDetails];

  const handleBack = React.useCallback(() => {
    router.back();
  }, [router]);

  const handleBook = React.useCallback(() => {
    const path = `/book/${id}` as RelativePathString;

    router.push(path);
  }, [id, router]);

  if (!trip) {
    return (
      <View style={styles.container}>
        <Text>Trip not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <FlatList
            data={trip.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={styles.imageScroll}
            keyExtractor={(index) => index.toString()}
            renderItem={({ item }) => (
              <AnimatedImage
                source={{ uri: item }}
                style={styles.image}
                entering={FadeIn}
              />
            )}
          />

          <Pressable style={styles.backButton} onPress={handleBack}>
            <AntDesign name="arrowleft" color={'#fff'} size={24} />
          </Pressable>
        </View>

        <Animated.View style={styles.content} entering={FadeInDown.delay(200)}>
          <View style={styles.header}>
            <View>
              <Text style={styles.type}>{trip.type} Trip</Text>
              <Text style={styles.title}>{trip.title}</Text>
            </View>
            <Text style={styles.price}>${trip.price}</Text>
          </View>

          <View style={styles.ratingContainer}>
            <AntDesign name="star" size={20} color="#FFD700" fill="#FFD700" />
            <Text style={styles.rating}>
              {trip.rating} ({trip.reviews} reviews)
            </Text>
          </View>

          <SectionTrip sectionTitle="Summary">
            <Text style={styles.summary}>{trip.summary}</Text>
            <View style={styles.tripInfo}>
              <Text style={styles.infoText}>Duration: {trip.duration}</Text>
              <Text style={styles.infoText}>Group size: {trip.groupSize}</Text>
            </View>
          </SectionTrip>

          <SectionTrip sectionTitle="What's Included">
            {trip.includes.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <AntDesign name="check" size={20} color="#22c55e" />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </SectionTrip>

          <SectionTrip sectionTitle="What's Not Included">
            {trip.excludes.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <AntDesign name="warning" size={20} color="#ef4444" />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </SectionTrip>

          <SectionTrip sectionTitle="Terms & Conditions">
            {trip.terms.map((term, index) => (
              <Text key={index} style={styles.termText}>
                • {term}
              </Text>
            ))}
          </SectionTrip>
        </Animated.View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.bookButton} onPress={handleBook}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </Pressable>
      </View>
    </View>
  );
}
