import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pizza } from '../models/pizza.model';

@Injectable({ providedIn: 'root' })
export class PizzaService {
  private readonly url =
    'https://my-json-server.typicode.com/zoelounge/menupizza/cards';

  constructor(private http: HttpClient) {}

  getPizzas(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>(this.url);
  }
}