export interface Flight {
  id: string
  airline: string
  airlineCode: string
  from: string
  fromCode: string
  to: string
  toCode: string
  departureTime: string
  arrivalTime: string
  duration: string
  stops: number
  stopCity?: string
  price: number
  class: 'Economy' | 'Premium Economy' | 'Business' | 'First'
  features: string[]
}

export interface Hotel {
  id: string
  name: string
  location: string
  image: string
  rating: number
  reviews: number
  price: number
  amenities: string[]
  badge?: string
}

export interface Deal {
  id: string
  title: string
  description: string
  image: string
  category: string
  discount: number
  originalPrice: number
  salePrice: number
  expiryDate: string
  code?: string
}

export interface Booking {
  id: string
  type: 'flight' | 'hotel' | 'package'
  route: string
  date: string
  amount: number
  status: 'Confirmed' | 'Upcoming' | 'Completed' | 'Cancelled'
  image: string
}

export const mockFlights: Flight[] = [
  {
    id: '1',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    from: 'Lagos',
    fromCode: 'LOS',
    to: 'London',
    toCode: 'LHR',
    departureTime: '10:30',
    arrivalTime: '21:45',
    duration: '11h 15m',
    stops: 1,
    stopCity: 'DOH',
    price: 420,
    class: 'Economy',
    features: ['Meal', 'Entertainment', 'WiFi'],
  },
  {
    id: '2',
    airline: 'Emirates',
    airlineCode: 'EK',
    from: 'Lagos',
    fromCode: 'LOS',
    to: 'London',
    toCode: 'LHR',
    departureTime: '14:20',
    arrivalTime: '05:30',
    duration: '15h 10m',
    stops: 1,
    stopCity: 'DXB',
    price: 380,
    class: 'Economy',
    features: ['Meal', 'Entertainment'],
  },
  {
    id: '3',
    airline: 'British Airways',
    airlineCode: 'BA',
    from: 'Lagos',
    fromCode: 'LOS',
    to: 'London',
    toCode: 'LHR',
    departureTime: '22:45',
    arrivalTime: '10:20',
    duration: '11h 35m',
    stops: 0,
    price: 550,
    class: 'Business',
    features: ['Lie-flat seat', 'Lounge', 'Priority'],
  },
  {
    id: '4',
    airline: 'Turkish Airlines',
    airlineCode: 'TK',
    from: 'Lagos',
    fromCode: 'LOS',
    to: 'London',
    toCode: 'LHR',
    departureTime: '11:00',
    arrivalTime: '23:15',
    duration: '12h 15m',
    stops: 1,
    stopCity: 'IST',
    price: 350,
    class: 'Economy',
    features: ['Meal', 'Entertainment'],
  },
  {
    id: '5',
    airline: 'Ethiopian Airlines',
    airlineCode: 'ET',
    from: 'Lagos',
    fromCode: 'LOS',
    to: 'London',
    toCode: 'LHR',
    departureTime: '08:15',
    arrivalTime: '20:40',
    duration: '12h 25m',
    stops: 1,
    stopCity: 'ADD',
    price: 320,
    class: 'Economy',
    features: ['Meal'],
  },
  {
    id: '6',
    airline: 'KLM',
    airlineCode: 'KL',
    from: 'Lagos',
    fromCode: 'LOS',
    to: 'London',
    toCode: 'LHR',
    departureTime: '23:30',
    arrivalTime: '12:10',
    duration: '12h 40m',
    stops: 1,
    stopCity: 'AMS',
    price: 400,
    class: 'Economy',
    features: ['Meal', 'Entertainment'],
  },
]

export const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'Grand Marina Hotel',
    location: 'Dubai Marina, UAE',
    image: '/images/hotel-luxury.jpg',
    rating: 4.8,
    reviews: 2340,
    price: 189,
    amenities: ['WiFi', 'Pool', 'Spa', 'Gym'],
    badge: 'Top Pick',
  },
  {
    id: '2',
    name: 'Sunset Beach Resort',
    location: 'Bali, Indonesia',
    image: '/images/dest-bali.jpg',
    rating: 4.6,
    reviews: 1856,
    price: 120,
    amenities: ['WiFi', 'Pool', 'Beach'],
    badge: 'Bundle & Save',
  },
  {
    id: '3',
    name: 'Royal Palace Hotel',
    location: 'Istanbul, Turkey',
    image: '/images/dest-istanbul.jpg',
    rating: 4.7,
    reviews: 3120,
    price: 145,
    amenities: ['WiFi', 'Spa', 'Restaurant'],
  },
  {
    id: '4',
    name: 'Ocean View Suites',
    location: 'Maldives',
    image: '/images/dest-maldives.jpg',
    rating: 4.9,
    reviews: 980,
    price: 350,
    amenities: ['WiFi', 'Pool', 'Spa', 'Water Sports'],
    badge: 'Luxury',
  },
  {
    id: '5',
    name: 'City Center Inn',
    location: 'London, UK',
    image: '/images/dest-london.jpg',
    rating: 4.3,
    reviews: 4200,
    price: 95,
    amenities: ['WiFi', 'Restaurant'],
  },
  {
    id: '6',
    name: 'Table Bay Hotel',
    location: 'Cape Town, SA',
    image: '/images/dest-capetown.jpg',
    rating: 4.7,
    reviews: 1560,
    price: 165,
    amenities: ['WiFi', 'Pool', 'Spa'],
  },
]

export const mockDeals: Deal[] = [
  {
    id: '1',
    title: 'Student Summer Escape',
    description: 'Special fares for students traveling to Europe this summer. Valid student ID required.',
    image: '/images/student-travel.jpg',
    category: 'student',
    discount: 30,
    originalPrice: 800,
    salePrice: 560,
    expiryDate: '2026-08-31T23:59:59',
    code: 'STUDENT30',
  },
  {
    id: '2',
    title: 'Business Class Upgrade',
    description: 'Upgrade to Business Class on select routes for just $199 more. Priority boarding included.',
    image: '/images/business-travel.jpg',
    category: 'business',
    discount: 40,
    originalPrice: 1200,
    salePrice: 720,
    expiryDate: '2026-07-15T23:59:59',
    code: 'BIZ40',
  },
  {
    id: '3',
    title: 'Hajj 2026 Early Bird',
    description: 'Complete Hajj package with flights, accommodation, and guided tours. Book early and save.',
    image: '/images/pilgrimage.jpg',
    category: 'pilgrimage',
    discount: 25,
    originalPrice: 3500,
    salePrice: 2625,
    expiryDate: '2026-05-31T23:59:59',
    code: 'HAJJ25',
  },
  {
    id: '4',
    title: 'Family Fun Package',
    description: 'Kids fly free on select routes to Dubai, Bali, and Maldives. Family hotel packages included.',
    image: '/images/family-travel.jpg',
    category: 'family',
    discount: 35,
    originalPrice: 2400,
    salePrice: 1560,
    expiryDate: '2026-09-30T23:59:59',
    code: 'FAMILY35',
  },
  {
    id: '5',
    title: 'Flash Sale: Dubai',
    description: 'Limited time offer on Dubai flights. Economy class from $299 round trip.',
    image: '/images/dest-dubai.jpg',
    category: 'flash',
    discount: 45,
    originalPrice: 650,
    salePrice: 357,
    expiryDate: '2026-05-25T23:59:59',
    code: 'DUBAI45',
  },
  {
    id: '6',
    title: 'African Adventure',
    description: 'Explore Nairobi, Cape Town, and Lagos with our special African routes package.',
    image: '/images/dest-nairobi.jpg',
    category: 'flash',
    discount: 20,
    originalPrice: 900,
    salePrice: 720,
    expiryDate: '2026-06-15T23:59:59',
    code: 'AFRICA20',
  },
]

export const mockBookings: Booking[] = [
  {
    id: 'BK001',
    type: 'flight',
    route: 'Lagos → London',
    date: '2026-06-15',
    amount: 420,
    status: 'Confirmed',
    image: '/images/dest-london.jpg',
  },
  {
    id: 'BK002',
    type: 'hotel',
    route: 'Grand Marina Hotel, Dubai',
    date: '2026-07-01',
    amount: 945,
    status: 'Upcoming',
    image: '/images/hotel-luxury.jpg',
  },
  {
    id: 'BK003',
    type: 'flight',
    route: 'Nairobi → New York',
    date: '2026-04-10',
    amount: 780,
    status: 'Completed',
    image: '/images/dest-newyork.jpg',
  },
  {
    id: 'BK004',
    type: 'package',
    route: 'Hajj Package 2025',
    date: '2025-06-01',
    amount: 3200,
    status: 'Completed',
    image: '/images/dest-mecca.jpg',
  },
  {
    id: 'BK005',
    type: 'flight',
    route: 'Lagos → Paris',
    date: '2026-08-20',
    amount: 380,
    status: 'Upcoming',
    image: '/images/dest-paris.jpg',
  },
]

export const visaCountries = [
  { country: 'United Kingdom', flag: 'UK', types: ['Tourist', 'Business', 'Student'] },
  { country: 'United States', flag: 'US', types: ['Tourist', 'Business', 'Student'] },
  { country: 'Canada', flag: 'CA', types: ['Tourist', 'Business', 'Student'] },
  { country: 'Schengen', flag: 'EU', types: ['Tourist', 'Business'] },
  { country: 'Saudi Arabia', flag: 'SA', types: ['Umrah', 'Hajj', 'Work'] },
  { country: 'Turkey', flag: 'TR', types: ['Tourist', 'Business'] },
  { country: 'UAE', flag: 'AE', types: ['Tourist', 'Business', 'Transit'] },
  { country: 'South Africa', flag: 'ZA', types: ['Tourist', 'Business'] },
]
