import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {Product} from '../../models/product';
import {CurrencyPipe, DecimalPipe} from '@angular/common';
import {CartService} from '../../services/cart/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [
    DecimalPipe,
    CurrencyPipe,
  ],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})

export class ProductCardComponent {

  @Input() product!: Product;
  @Output() addedToCart: EventEmitter<Product> = new EventEmitter<Product>();

  private cartService: CartService = inject(CartService);

  addToCart(): void {
    this.cartService.addToCart(this.product);
    this.addedToCart.emit(this.product);
  }
}
