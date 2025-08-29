
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private base = environment.apiBase + '/products';

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.base);
  }
  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.base}/${id}`);
  }
  create(data: Product): Observable<Product> {
    return this.http.post<Product>(this.base, data);
  }
  // Update endpoint may not exist in your backend; uncomment if you add it.
  // update(id: number, data: Product): Observable<Product> {
  //   return this.http.put<Product>(`${this.base}/${id}`, data);
  // }
  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
