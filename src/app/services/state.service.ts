import { Injectable, signal, computed } from '@angular/core';
export interface UserProfile {
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Guest';
  token?: string;
}

@Injectable({
  providedIn: 'root' 
})
export class StateService {
  

  currentUser = signal<UserProfile>({ 
    name: '', 
    email: '', 
    role: 'Guest' 
  });

  cart = signal<number[]>([]);

  isLoading = signal<boolean>(false);

  isAdmin = computed(() => this.currentUser().role === 'Admin');
  isLoggedIn = computed(() => this.currentUser().role !== 'Guest');
  cartCount = computed(() => this.cart().length);

  constructor() {

  }


  login(user: UserProfile) {
    this.currentUser.set(user);
  }

  logout() {
    this.currentUser.set({ name: '', email: '', role: 'Guest' });
    this.cart.set([]);
  }

  addToCart(machineId: number) {
    this.cart.update(values => [...values, machineId]);
  }
}