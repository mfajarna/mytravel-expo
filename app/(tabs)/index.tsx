import { trips } from '@/dummy';
import { AntDesign } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function TripsScreen() {
  const router = useRouter();

  const handlerTripPress = React.useCallback(
    (tripId: string) => {
      router.push(`/trip/${tripId}`);
    },
    [router]
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Find your perfect trip</Text>
      </View>

      <View style={styles.tripsContainer}>
        {trips.map((trip, index) => (
          <AnimatedPressable
            key={trip.id}
            style={styles.tripCard}
            entering={FadeInDown.delay(index * 200)}
            onPress={() => handlerTripPress(trip.id)}
          >
            <Image
              source={{ uri: `${trip.image}?w=800` }}
              style={styles.tripImage}
              transition={200}
            />
            <View style={styles.tripType}>
              <Text style={styles.tripTypeText}>{trip.type}</Text>
            </View>
            <View style={styles.tripInfo}>
              <Text style={styles.tripTitle}>{trip.title}</Text>
              <View style={styles.tripDetails}>
                <View style={styles.rating}>
                  <AntDesign
                    name="star"
                    size={16}
                    color="#FFD700"
                    fill="#FFD700"
                  />
                  <Text style={styles.ratingText}>
                    {trip.rating} ({trip.reviews})
                  </Text>
                </View>
                <Text style={styles.price}>${trip.price}</Text>
              </View>
            </View>
          </AnimatedPressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  tripsContainer: {
    padding: 16,
  },
  tripCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tripImage: {
    width: '100%',
    height: 200,
  },
  tripType: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tripTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0066FF',
  },
  tripInfo: {
    padding: 16,
  },
  tripTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  tripDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#666',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0066FF',
  },
});
