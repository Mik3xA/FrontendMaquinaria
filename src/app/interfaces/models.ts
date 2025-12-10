export interface Machinery {
  id?: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  listingType: string; 
  isPromotion: boolean;
  isAvailable?: boolean;
}

export interface LoginResponse {
  token: string;
}

export interface UserRegister {
  name: string;
  email: string;
  password: string;
}