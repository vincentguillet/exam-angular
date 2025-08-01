import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {Product} from '../../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})

export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cart$: Observable<CartItem[]> = this.cartSubject.asObservable();

  private loadCart(): CartItem[] {
    const raw = localStorage.getItem("CART_ITEMS");
    return raw ? JSON.parse(raw) : [];
  }

  private saveCart(cart: CartItem[]): void {
    localStorage.setItem("CART_ITEMS", JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  addToCart(product: Product): void {
    const current = [...this.cartSubject.value];
    const index = current.findIndex(item => item.product.id === product.id);

    if (index !== -1) {
      current[index].quantity += 1;
    } else {
      current.push({ product, quantity: 1 });
    }

    this.saveCart(current);
  }

  removeFromCart(productId: number): void {
    const updated = this.cartSubject.value.filter(item => item.product.id !== productId);
    this.saveCart(updated);
  }

  clearCart(): void {
    this.saveCart([]);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const updated = this.cartSubject.value.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    );

    this.saveCart(updated);
  }

  getTotal(): number {
    return this.cartSubject.value.reduce((acc, item) => {
      const price = item.product.fullPrice * (1 - item.product.discountPercent);
      return acc + price * item.quantity;
    }, 0);
  }
}
