import { AntDesign } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

const SuccessBookScreen = () => {
  const router = useRouter();

  const handleHome = React.useCallback(() => {
    router.replace('/(tabs)');
  }, [router]);

  return (
    <View style={styles.container}>
      <Animated.View style={styles.content} entering={FadeIn}>
        <AntDesign name="checkcircle" size={80} color="#22c55e" />
        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.message}>
          Your trip has been successfully booked. We've sent you an email with
          all the details.
        </Text>
        <Text style={styles.bookingInfo}>
          You can view your booking details and itinerary in the confirmation
          email.
        </Text>
      </Animated.View>

      <Pressable style={styles.homeButton} onPress={handleHome}>
        <Text style={styles.homeButtonText}>Return to Home</Text>
      </Pressable>
    </View>
  );
};

export default SuccessBookScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 100,
    paddingBottom: 40,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 24,
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 24,
  },
  bookingInfo: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  homeButton: {
    backgroundColor: '#0066FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  homeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
