export interface NavigationItem {
  id: string;
  label: string;
  iconName: string;
}

export interface VillageSpot {
  id: string;
  name: string;
  category: 'natural' | 'cultural' | 'homestay' | 'agricultural';
  description: string;
  fullDetails: string;
  image: string;
  location: string;
  activities: string[];
  highlights: string[];
  bestTimeToVisit: string;
}

export interface LocalProduct {
  id: string;
  name: string;
  category: 'tea' | 'food' | 'craft' | 'fruit';
  price: string;
  unit: string;
  description: string;
  origin: string;
  rating: number;
  image: string;
  badge?: string;
  ingredientsOrDetails: string;
}

export interface CulturalItem {
  id: string;
  title: string;
  ethnicGroup: string;
  type: 'festival' | 'cuisine' | 'costume' | 'craft' | 'music';
  summary: string;
  description: string;
  image: string;
  significance: string;
  period: string;
}

export interface VillageEvent {
  id: string;
  title: string;
  date: string;
  lunarDate?: string;
  location: string;
  description: string;
  category: 'festival' | 'agricultural' | 'meeting' | 'tourism';
  status: 'upcoming' | 'ongoing' | 'annual';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'landscape' | 'culture' | 'people' | 'food' | 'events';
  imageUrl: string;
  caption: string;
  photographer?: string;
}

export interface ReviewEntry {
  id: string;
  author: string;
  origin: string;
  rating: number;
  date: string;
  comment: string;
  avatarBg: string;
  photos?: string[];
  likes: number;
}

export interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  checkInDate: string;
  checkOutDate: string;
  guestCount: number;
  homestayPreference: string;
  specialRequests: string;
  services: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  source?: string;
}
