export interface Tour {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  location: string;
  category: string;
}

export interface Booking {
  id: string;
  userId: string;
  tourId: string;
  tourTitle: string;
  userName: string;
  userEmail: string;
  date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  totalPrice: number;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  role: 'user' | 'admin';
}
