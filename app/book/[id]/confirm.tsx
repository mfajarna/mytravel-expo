import FormInput from '@/components/form-input/form-input';
import { bookConfirmSchema, TFormBookConfirmSchema } from '@/schema';
import { AntDesign } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const tripDetails = {
  '1': {
    title: 'Bali Adventure Package',
    price: 899,
  },
  '2': {
    title: 'Tokyo Cultural Experience',
    price: 1299,
  },
  '3': {
    title: 'Swiss Alps Expedition',
    price: 1599,
  },
};

const ConfirmScreen = () => {
  const params = useLocalSearchParams();
  const router = useRouter();
  const trip = tripDetails[params.id as keyof typeof tripDetails];

  const handleBack = React.useCallback(() => {
    router.back();
  }, [router]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TFormBookConfirmSchema>({
    resolver: zodResolver(bookConfirmSchema),
    defaultValues: {
      cardNumber: '',
      expDate: '',
      cvv: '',
      cardHolder: '',
      streetAddr: '',
      city: '',
      state: '',
      zip: '',
      country: '',
    },
  });

  const onSubmitForm = React.useCallback(
    (data: TFormBookConfirmSchema) => {
      router.push(`/book/${params.id}/success`);
    },
    [params.id, router]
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
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <AntDesign name="arrowleft" color="#1a1a1a" size={24} />
        </Pressable>
        <Text style={styles.headerTitle}>Payment Details</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(200)}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trip Summary</Text>
            <View style={styles.summaryCard}>
              <View style={{ marginBottom: 10 }}>
                <Text style={styles.tripTitle}>{params.firstName}</Text>
                <Text style={styles.tripTitle}>{params.email}</Text>
                <Text style={styles.tripTitle}>{params.phone}</Text>
                <Text style={styles.tripTitle}>Booking Date {params.date}</Text>
                <Text style={styles.tripTitle}>Guests {params.guests}</Text>
                {params.specialRequests && (
                  <Text style={styles.tripTitle}>
                    Special Requests {params.specialRequests}
                  </Text>
                )}
              </View>

              <Text style={styles.tripTitle}>{trip.title}</Text>
              <Text style={styles.tripPrice}>${trip.price}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            <View style={styles.paymentCard}>
              <FormInput
                control={control}
                name="cardNumber"
                placeholder="Card Number"
                keyboardType="number-pad"
                errors={errors}
              />
              <View style={styles.row}>
                <FormInput
                  control={control}
                  name="expDate"
                  placeholder="MM/YY"
                  style={styles.halfInput}
                  keyboardType="number-pad"
                  errors={errors}
                />
                <FormInput
                  control={control}
                  name="cvv"
                  placeholder="CVV"
                  style={styles.halfInput}
                  keyboardType="number-pad"
                  errors={errors}
                />
              </View>

              <FormInput
                control={control}
                name="cardHolder"
                placeholder="Cardholder Name"
                style={styles.halfInput}
                errors={errors}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Billing Address</Text>
            <View style={styles.addressCard}>
              <FormInput
                control={control}
                name="streetAddr"
                placeholder="Street Address"
                errors={errors}
              />
              <FormInput
                control={control}
                name="city"
                placeholder="City"
                errors={errors}
              />
              <View style={styles.row}>
                <FormInput
                  control={control}
                  name="state"
                  placeholder="State"
                  style={styles.halfInput}
                  errors={errors}
                />
                <FormInput
                  control={control}
                  name="zip"
                  placeholder="Zip Code"
                  keyboardType="number-pad"
                  style={styles.halfInput}
                  errors={errors}
                />
              </View>
              <FormInput
                control={control}
                name="country"
                placeholder="Country"
                errors={errors}
              />
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>${trip.price}</Text>
        </View>
        <Pressable
          style={styles.confirmButton}
          onPress={handleSubmit(onSubmitForm)}
        >
          <Text style={styles.confirmButtonText}>Confirm Payment</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ConfirmScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.select({ ios: 60, default: 40 }),
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
    marginRight: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  summaryCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
  },
  tripTitle: {
    fontSize: 16,
    color: '#1a1a1a',
    marginBottom: 8,
  },
  tripPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066FF',
  },
  paymentCard: {
    gap: 12,
  },
  addressCard: {
    gap: 12,
  },
  input: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    color: '#1a1a1a',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  footer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: '#666',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066FF',
  },
  confirmButton: {
    backgroundColor: '#0066FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
