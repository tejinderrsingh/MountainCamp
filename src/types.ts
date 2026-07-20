export type CamperCategory = "Economy" | "Standard" | "Premium" | "Luxury";

export interface Campervan {
  id: string;
  name: string;
  category: CamperCategory;
  tagline: string;
  pricePerDay: number;
  rating: number;
  reviewCount: number;
  images: string[];
  specs: {
    engine: string;
    transmission: "Automatic" | "Manual";
    fuelType: "Diesel" | "Gasoline" | "Electric";
    seats: number;
    sleeps: number;
    dimensions: string;
  };
  amenities: {
    kitchen: boolean;
    bathroom: boolean;
    wifi: boolean;
    solar: boolean;
    ac: boolean;
    heater: boolean;
    fridge: boolean;
    shower: boolean;
    bikeRack: boolean;
  };
  insuranceOptions: {
    name: string;
    price: number;
    coverage: string;
    deductible: number;
  }[];
  cancellationPolicy: string;
  description: string;
  features: string[];
}

export interface Review {
  id: string;
  campervanId: string;
  userName: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  images?: string[];
  verified: boolean;
}

export interface AddOnService {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: "flat" | "per_day";
  icon: string;
}

export interface Destination {
  id: string;
  title: string;
  region: string;
  description: string;
  image: string;
  coordinates: { lat: number; lng: number };
  difficulty: "Easy" | "Moderate" | "Challenging";
  bestSeason: string;
  highlights: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  date: string;
  readTime: string;
  tags: string[];
}

export interface Booking {
  id: string;
  campervanId: string;
  campervanName: string;
  campervanImage: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  basePrice: number;
  addOnsPrice: number;
  insurancePrice: number;
  tax: number;
  discount: number;
  promoCode?: string;
  totalPrice: number;
  customerDetails: {
    name: string;
    email: string;
    phone: string;
  };
  addOns: { id: string; quantity: number; price: number }[];
  insuranceSelected: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  paymentMethod: "Stripe" | "Razorpay";
  paymentStatus: "Paid" | "Unpaid" | "Refunded";
  invoiceNumber: string;
  qrCodeUrl: string;
  referralCodeUsed?: string;
  loyaltyPointsEarned: number;
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  status: "Open" | "In Progress" | "Resolved";
  createdAt: string;
  messages: {
    sender: "user" | "support" | "ai";
    text: string;
    timestamp: string;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  referralCode: string;
  loyaltyPoints: number;
  wishlist: string[]; // Campervan IDs
}

export interface FAQ {
  question: string;
  answer: string;
  category: "Booking" | "Vehicles" | "Insurance" | "Support";
}
