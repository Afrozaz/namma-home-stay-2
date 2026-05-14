export interface Stay {
  id: string;
  name: string;
  location: string;
  region: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  image: string;
  category: 'Hill' | 'Beach' | 'Eco' | 'Heritage';
  description: string;
  amenities: string[];
}

export interface Experience {
  id: string;
  name: string;
  location: string;
  image: string;
  price: number;
  duration: string;
  rating: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
