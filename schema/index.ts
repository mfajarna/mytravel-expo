import { z } from 'zod';

export type TFormBookSchema = z.infer<typeof bookInformationSchema>;
export type TFormBookConfirmSchema = z.infer<typeof bookConfirmSchema>;

export const bookInformationSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  date: z.string().min(1, 'Date is required'),
  guests: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: 'Number of guests must be a positive number',
  }),
  specialRequests: z.string().optional(),
});

export const bookConfirmSchema = z.object({
  cardNumber: z.string().min(1, 'Card number is required.'),
  expDate: z.string().min(1, 'Exp date card is requierd.'),
  cvv: z.string().min(1, 'CVV is required.'),
  cardHolder: z.string().min(1, 'Card holder name is required.'),
  streetAddr: z.string().min(1, 'Street Address is required'),
  city: z.string().min(1, 'City is required.'),
  state: z.string().min(1, 'State is required.'),
  zip: z.string().min(1, 'Zip code is required.'),
  country: z.string().min(1, 'Country is required.'),
});
