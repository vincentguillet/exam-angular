import {Component, inject, OnInit} from '@angular/core';
import {CartService} from '../../services/cart/cart.service';
import {CurrencyPipe} from '@angular/common';
import {CartItem} from '../../models/cart-item';
import {LoaderComponent} from '../loader/loader.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CurrencyPipe,
    LoaderComponent
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  isLoading: boolean = true;

  cartItems: CartItem[] = [];
  private cartService = inject(CartService);

  ngOnInit() {
    this.cartService.cart$.subscribe(cart => {
      this.cartItems = cart;
      this.isLoading = false;
    });
  }

  updateQuantity(productId: number, quantity: number) {
    this.cartService.updateQuantity(productId, quantity);
  }

  remove(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  clear() {
    this.cartService.clearCart();
  }

  get total() {
    return this.cartService.getTotal();
  }
}
