
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  private base = environment.apiBase + '/categories';

  getAll(): Observable<Category[]> {
    return this.http.get<Category[]>(this.base);
  }
  getById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.base}/${id}`);
  }
  create(data: Category): Observable<Category> {
    return this.http.post<Category>(this.base, data);
  }
  // update(id: number, data: Category): Observable<Category> {
  //   return this.http.put<Category>(`${this.base}/${id}`, data);
  // }
  delete(id: number) {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
