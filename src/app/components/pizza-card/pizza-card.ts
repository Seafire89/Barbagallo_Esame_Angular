import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pizza } from '../../models/pizza.model';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-pizza-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pizza-card.html',
  styleUrl: './pizza-card.scss',
})
export class PizzaCard {
  @Input() pizza!: Pizza;

  constructor(public cart: CartService) {}

  get qty(): number {
    return this.cart.qtyOf(this.pizza.id);
  }

  add(): void { this.cart.add(this.pizza); }
  minus(): void { this.cart.minus(this.pizza.id); }
  removeAll(): void { this.cart.removeAll(this.pizza.id); }
}