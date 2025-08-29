
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Supplier } from '../models/supplier.model';

@Injectable({ providedIn: 'root' })
export class SupplierService {
  private http = inject(HttpClient);
  private base = environment.apiBase + '/suppliers';

  getAll(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(this.base);
  }
  getById(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.base}/${id}`);
  }
  create(data: Supplier): Observable<Supplier> {
    return this.http.post<Supplier>(this.base, data);
  }
  // update(id: number, data: Supplier): Observable<Supplier> {
  //   return this.http.put<Supplier>(`${this.base}/${id}`, data);
  // }
  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
