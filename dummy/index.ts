type TTrip = {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  type: 'Private' | 'Open';
};

type TTripDesc = {
  title: string;
  images: string[];
  price: number;
  rating: number;
  reviews: number;
  type: 'Private' | 'Open';
  summary: string;
  duration: string;
  groupSize: string;
  includes: string[];
  excludes: string[];
  terms: string[];
};

type TTripDetails = {
  [key: string]: TTripDesc;
};

type Trip = {
  title: string;
  image: string;
  price: number;
  duration: string;
  groupSize: string;
};

type BookTripDetails = {
  [key: string]: Trip;
};

export const trips: TTrip[] = [
  {
    id: '1',
    title: 'Bali Adventure Package',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    price: 899,
    rating: 4.8,
    reviews: 245,
    type: 'Private',
  },
  {
    id: '2',
    title: 'Tokyo Cultural Experience',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    price: 1299,
    rating: 4.9,
    reviews: 189,
    type: 'Open',
  },
  {
    id: '3',
    title: 'Swiss Alps Expedition',
    image: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95',
    price: 1599,
    rating: 4.7,
    reviews: 167,
    type: 'Private',
  },
];

export const tripDetails: TTripDetails = {
  '1': {
    title: 'Bali Adventure Package',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
      'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8',
      'https://images.unsplash.com/photo-1546484475-7f7bd55792da',
    ],
    price: 899,
    rating: 4.8,
    reviews: 245,
    type: 'Private',
    summary:
      'Experience the beauty of Bali with this exclusive 5-day adventure package. Visit ancient temples, explore rice terraces, and enjoy pristine beaches.',
    duration: '5 days, 4 nights',
    groupSize: '2-8 people',
    includes: [
      'Airport transfers',
      'Luxury accommodation',
      'Daily breakfast',
      'Professional guide',
      'All activities and entrance fees',
    ],
    excludes: [
      'International flights',
      'Travel insurance',
      'Personal expenses',
      'Additional meals',
    ],
    terms: [
      'Booking must be made at least 30 days in advance',
      'Valid passport required',
      'Cancellation policy applies',
      'Subject to availability',
    ],
  },
  '2': {
    title: 'Tokyo Cultural Experience',
    images: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e',
    ],
    price: 1299,
    rating: 4.9,
    reviews: 189,
    type: 'Open',
    summary:
      'Immerse yourself in Japanese culture with this comprehensive 7-day Tokyo tour. Experience traditional tea ceremonies, visit historic temples, and explore modern districts.',
    duration: '7 days, 6 nights',
    groupSize: '4-12 people',
    includes: [
      'Hotel accommodation',
      'Daily breakfast and dinner',
      'Public transport pass',
      'Guided tours',
      'Cultural activity fees',
    ],
    excludes: [
      'International flights',
      'Travel insurance',
      'Personal expenses',
      'Lunch meals',
    ],
    terms: [
      'Passport valid for 6 months required',
      '50% deposit required',
      'Free cancellation up to 45 days before',
      'Minimum 4 participants required',
    ],
  },
  '3': {
    title: 'Swiss Alps Expedition',
    images: [
      'https://images.unsplash.com/photo-1586752488885-6ce47fdfd874',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
      'https://images.unsplash.com/photo-1534777367038-9404f45b869a',
    ],
    price: 1599,
    rating: 4.7,
    reviews: 167,
    type: 'Private',
    summary:
      'Embark on an unforgettable journey through the Swiss Alps. Experience breathtaking mountain views, luxury chalets, and world-class skiing.',
    duration: '6 days, 5 nights',
    groupSize: '2-6 people',
    includes: [
      'Luxury chalet accommodation',
      'All meals included',
      'Ski equipment rental',
      'Private instructor',
      'Mountain guide',
    ],
    excludes: [
      'International flights',
      'Travel insurance',
      'Personal gear',
      'Additional activities',
    ],
    terms: [
      'Winter season only (Dec-Mar)',
      'Advanced booking required',
      'Weather-dependent activities',
      'Physical fitness required',
    ],
  },
};

export const bookTripDetails: BookTripDetails = {
  '1': {
    title: 'Bali Adventure Package',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
    price: 899,
    duration: '5 days, 4 nights',
    groupSize: '2-8 people',
  },
  '2': {
    title: 'Tokyo Cultural Experience',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
    price: 1299,
    duration: '7 days, 6 nights',
    groupSize: '4-12 people',
  },
  '3': {
    title: 'Swiss Alps Expedition',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    price: 1599,
    duration: '6 days, 5 nights',
    groupSize: '2-6 people',
  },
};
