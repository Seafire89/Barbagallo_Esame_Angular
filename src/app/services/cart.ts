import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Pizza } from '../models/pizza.model';

export interface CartItem {
  pizza: Pizza;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  items$ = this.itemsSubject.asObservable();

  get items(): CartItem[] {
    return this.itemsSubject.value;
  }

  qtyOf(pizzaId: number): number {
    return this.items.find(i => i.pizza.id === pizzaId)?.qty ?? 0;
  }

  add(pizza: Pizza): void {
    const found = this.items.find(i => i.pizza.id === pizza.id);
    if (found) {
      this.itemsSubject.next(
        this.items.map(i => i.pizza.id === pizza.id ? { ...i, qty: i.qty + 1 } : i)
      );
    } else {
      this.itemsSubject.next([...this.items, { pizza, qty: 1 }]);
    }
  }

  minus(pizzaId: number): void {
    const found = this.items.find(i => i.pizza.id === pizzaId);
    if (!found) return;

    if (found.qty <= 1) {
      this.itemsSubject.next(this.items.filter(i => i.pizza.id !== pizzaId));
      return;
    }

    this.itemsSubject.next(
      this.items.map(i => i.pizza.id === pizzaId ? { ...i, qty: i.qty - 1 } : i)
    );
  }

  removeAll(pizzaId: number): void {
    this.itemsSubject.next(this.items.filter(i => i.pizza.id !== pizzaId));
  }

  clear(): void {
    this.itemsSubject.next([]);
  }

  totalCount(): number {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  }

  totalPrice(): number {
    return this.items.reduce((sum, i) => sum + i.qty * i.pizza.price, 0);
  }
}