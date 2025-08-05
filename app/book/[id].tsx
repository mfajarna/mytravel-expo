import FormInput from '@/components/form-input/form-input';
import { bookTripDetails } from '@/dummy';
import { bookInformationSchema, TFormBookSchema } from '@/schema';
import { AntDesign } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { Image } from 'expo-image';
import {
  RelativePathString,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import styles from './styles';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export default function BookingScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const trip = React.useMemo(
    () => bookTripDetails[id as keyof typeof bookTripDetails],
    [id]
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TFormBookSchema>({
    resolver: zodResolver(bookInformationSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      date: '',
      guests: '',
      specialRequests: '',
    },
  });

  const handleBack = React.useCallback(() => {
    router.back();
  }, [router]);

  const onSubmitForm = React.useCallback(
    (data: TFormBookSchema) => {
      router.push({
        pathname: `/book/${id}/confirm` as RelativePathString,
        params: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          date: data.date,
          guests: data.guests,
          specialRequests: data.specialRequests,
        },
      });
    },
    [id, router]
  );

  if (!trip) {
    return (
      <View style={styles.container}>
        <Text>Trip not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
      style={styles.container}
    >
      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Image
            source={{ uri: `${trip.image}` }}
            style={styles.image}
            transition={200}
          />
          <Pressable style={styles.backButton} onPress={handleBack}>
            <AntDesign name="arrowleft" color="#fff" size={24} />
          </Pressable>
          <View style={styles.overlay}>
            <Text style={styles.title}>{trip.title}</Text>
            <Text style={styles.duration}>{trip.duration}</Text>
          </View>
        </View>

        <Animated.View style={styles.content} entering={FadeInDown.delay(200)}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trip Details</Text>
            <View style={styles.tripInfo}>
              <View style={styles.infoRow}>
                <AntDesign name="calendar" size={20} color="#666" />
                <Text style={styles.infoText}>{trip.duration}</Text>
              </View>
              <View style={styles.infoRow}>
                <AntDesign name="user" size={20} color="#666" />
                <Text style={styles.infoText}>{trip.groupSize}</Text>
              </View>
              <View style={styles.infoRow}>
                <AntDesign name="creditcard" size={20} color="#666" />
                <Text style={styles.infoText}>${trip.price} per person</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <View style={styles.inputGroup}>
              <FormInput
                control={control}
                name="firstName"
                placeholder="Enter your first name"
                label="First Name"
                errors={errors}
              />
              <FormInput
                control={control}
                name="lastName"
                placeholder="Enter your last name"
                label="Last Name"
                errors={errors}
              />
              <FormInput
                control={control}
                name="phone"
                placeholder="Enter your phone number"
                label="Phone Number"
                keyboardType={'phone-pad'}
                errors={errors}
              />
              <FormInput
                control={control}
                name="email"
                placeholder="Enter your email"
                label="Email"
                errors={errors}
                keyboardType="email-address"
              />
              <FormInput
                control={control}
                name="date"
                placeholder="Enter the date"
                label="Date"
                errors={errors}
              />
              <FormInput
                control={control}
                name="guests"
                placeholder="Enter number of guests"
                label="Number of Guests"
                errors={errors}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trip Preferences</Text>
            <View style={styles.inputGroup}>
              <FormInput
                control={control}
                name="specialRequests"
                placeholder="Any special requests?"
                label="Special Requests"
                errors={errors}
                multiline
              />
            </View>
          </View>
        </Animated.View>
      </AnimatedScrollView>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total Price</Text>
          <Text style={styles.price}>${trip.price}</Text>
        </View>
        <Pressable
          style={styles.bookButton}
          onPress={handleSubmit(onSubmitForm)}
        >
          <Text style={styles.bookButtonText}>Continue to Payment</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
