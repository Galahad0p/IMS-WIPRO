
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private base = environment.apiBase + '/users';

  currentUser: User | null = JSON.parse(localStorage.getItem('inventory_user') || 'null');

  isLoggedIn() { return !!this.currentUser; }

  login(username: string, password: string): Observable<User | null> {
    return this.http.post<User | null>(`${this.base}/login`, { username, password }).pipe(
      tap(user => {
        if (user) {
          this.currentUser = user;
          localStorage.setItem('inventory_user', JSON.stringify(user));
        }
      })
    );
  }

  register(username: string, password: string) {
    return this.http.post<User>(`${this.base}/register`, { username, password });
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('inventory_user');
  }
}
