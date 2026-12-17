const privateRoomFeatures = [
  'Private balcony',
  'Lake-facing views',
  'Outdoor seating',
  'Scenic surroundings',
  'Complimentary breakfast',
] as const;

const privateRoomFacilities = [
  'Lift access',
  'Comfortable air-conditioned rooms',
  'Modern attached bathrooms',
  'LED Smart TV',
  'Free Wi-Fi',
  'Electric kettle',
  'Tea and coffee-making facilities',
  'Telephone',
  'Charging points',
  'Reading lights',
  'Wardrobe',
  'Luggage rack',
  'Dressing table with mirror',
  '24-hour hot and cold water',
  'Fresh towels and toiletries',
] as const;

export type StayRoomDetails = {
  name: string;
  description: string;
  cardSummary?: string;
  climate?: string;
  bed?: string;
  floor?: string;
  view?: string;
  variants?: readonly { name: string; capacity: number }[];
  amenities: readonly string[];
  features?: readonly string[];
  facilities?: readonly string[];
};

export type FacilityPhotoGallery = {
  name: string;
  photos: readonly { src: string; alt: string; caption: string }[];
};

export const stayRoomTypes: readonly (StayRoomDetails & FacilityPhotoGallery)[] = [
  {
    name: 'Lake House Cottage', view: 'Lakeside setting',
    description: 'A cottage beside Ashtamudi Lake with a waterfront path just outside.',
    amenities: [],
    features: privateRoomFeatures,
    facilities: privateRoomFacilities.filter(facility => facility !== 'Lift access' && facility !== 'Telephone'),
    photos: [
      { src: 'assets/lake-house-cottage.webp', alt: 'Lake House Cottage beside the waterfront path and Ashtamudi Lake', caption: 'Lake House Cottage by the water' },
      { src: 'assets/lake-house-cottage-exterior.webp', alt: 'Closer view of the cottage exterior, with palms and the lake beyond', caption: 'Cottage exterior' },
    ],
  },
  {
    name: 'Deluxe Rooms', climate: 'AC', bed: 'Queen bed', floor: 'First floor',
    description: 'An air-conditioned room on the first floor with a queen bed and a private balcony.',
    amenities: [],
    features: privateRoomFeatures.filter(feature => feature !== 'Lake-facing views'),
    facilities: privateRoomFacilities,
    photos: [
      { src: 'assets/deluxe-room-1.jpg', alt: 'Deluxe room with a double bed, air conditioning, curtained window and wall-mounted TV', caption: 'Deluxe room' },
      { src: 'assets/deluxe-room-2.jpg', alt: 'TV, wardrobe and desk in the Deluxe room', caption: 'TV, wardrobe & desk' },
    ],
  },
  {
    name: 'Premium Suite', climate: 'AC', bed: 'Queen bed', view: 'Lake-view balcony',
    cardSummary: 'An air-conditioned suite with a queen bed, guest lounge and lake-view balcony.',
    description: 'An air-conditioned suite with a queen bed, a guest lounge, a lake-view balcony and a spacious attached bathroom.',
    amenities: [],
    features: [...privateRoomFeatures, 'Visiting room (guest lounge)'],
    facilities: privateRoomFacilities,
    photos: [
      { src: 'assets/premium-room-1.jpg', alt: 'Premium Suite double bed with white linen, wooden headboard and kettle', caption: 'Premium Suite' },
      { src: 'assets/premium-room-2.jpg', alt: 'Another view of the Premium Suite double bed and bedside tea and coffee facilities', caption: 'A closer look inside' },
      { src: 'assets/premium-bathroom.jpg', alt: 'Premium Suite attached bathroom with shower fittings, toilet and washbasin', caption: 'Attached bathroom' },
      { src: 'assets/room-balcony-lake-view.jpg', alt: 'View from the room balcony across coconut palms towards Ashtamudi Lake', caption: 'Balcony lake view' },
      { src: 'assets/guest-lounge.jpg', alt: 'Premium Suite guest lounge with cushioned wooden chairs, a large table and curtained windows', caption: 'Guest lounge' },
      { src: 'assets/guest-lounge-table.webp', alt: 'Cushioned wooden chairs around a glass-topped table in the Premium Suite guest lounge', caption: 'Guest lounge seating' },
    ],
  },
  {
    name: 'Super Deluxe Room', climate: 'AC', floor: 'Second floor', view: 'Wide lake view',
    description: 'An air-conditioned room on the second floor with a wide view of the lake.',
    amenities: [],
    features: [...privateRoomFeatures.filter(feature => feature !== 'Lake-facing views'), 'Wide view of the lake'],
    facilities: privateRoomFacilities,
    photos: [{ src: 'assets/super-deluxe-room.jpg', alt: 'Super Deluxe Room with a white-linen bed, wooden headboard and tea and coffee facilities', caption: 'Super Deluxe Room' }],
  },
  {
    name: 'Dormitory', climate: 'AC & non-AC options',
    description: 'Group accommodation with AC and non-AC dormitories. Each has a wardrobe, a long mirror and two attached bathrooms.',
    variants: [{ name: 'AC', capacity: 25 }, { name: 'Non-AC', capacity: 50 }],
    amenities: ['Wardrobe', 'Long mirror', 'Two attached bathrooms per dormitory', 'Lift access'],
    photos: [
      { src: 'assets/non-ac-dormitory.jpg', alt: 'Non-AC dormitory with multiple wooden single beds, red bedding and a curtained window', caption: 'Non-AC Dormitory' },
    ],
  },
];

export const royalFamilySuite: StayRoomDetails & FacilityPhotoGallery = {
  name: 'Royal Family Suite',
  photos: [{ src: 'assets/royal-family-suite.jpg', alt: 'Royal Family Suite with a bed, wardrobe with mirror, desk and wall-mounted television', caption: 'Royal Family Suite' }],
  description: 'A two-room family suite for four guests, with two extra beds available.',
  amenities: ['Sleeps 4 guests', '2 extra beds available'],
  features: ['Two rooms', ...privateRoomFeatures],
  facilities: privateRoomFacilities,
};
