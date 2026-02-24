import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PizzaService } from '../../services/pizza';
import { Pizza } from '../../models/pizza.model';
import { PizzaCard } from '../../components/pizza-card/pizza-card';
import { CartModal } from '../../components/cart-modal/cart-modal';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, PizzaCard, CartModal],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu implements OnInit {
  pizzas: Pizza[] = [];
  loading = true;
  cartOpen = false;

  constructor(
    private pizzaSrv: PizzaService,
    public cart: CartService
  ) {}

  ngOnInit(): void {
    this.pizzaSrv.getPizzas().subscribe({
      next: (data) => { this.pizzas = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openCart(): void { this.cartOpen = true; }
  closeCart(): void { this.cartOpen = false; }

  buy(): void {
    this.cart.clear();     // reset totale
    this.cartOpen = false; // chiude
  }
}