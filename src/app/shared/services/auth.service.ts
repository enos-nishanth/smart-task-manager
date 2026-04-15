import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { AuthResponse, LoginRequest, User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private currentUserSubject = new BehaviorSubject<User | null>(
    this.loadUserFromStorage()
  );
  public currentUser$ = this.currentUserSubject.asObservable();

  private tokenSubject = new BehaviorSubject<string | null>(
    this.getTokenFromStorage()
  );
  public token$ = this.tokenSubject.asObservable();

  constructor(private api: ApiService) {}

  // ✅ LOGIN (FIXED)
  login(credentials: LoginRequest, password: any): Observable<AuthResponse> {
    return this.api
      .post<AuthResponse>('/auth/login', credentials)
      .pipe(
        tap((response) => {
          this.setSession(response);
        })
      );
  }

  // ✅ REGISTER (ADDED 🔥)
  register(data: { name: string; email: string; password: string }): Observable<any> {
    return this.api.post('/auth/register', data);
  }

  // ✅ LOGOUT
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.tokenSubject.next(null);
    this.currentUserSubject.next(null);
  }

  // ✅ HELPERS
  getToken(): string | null {
    return this.tokenSubject.value;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // 🔥 CENTRALIZED SESSION HANDLING (BEST PRACTICE)
  private setSession(response: AuthResponse) {
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));

    this.tokenSubject.next(response.token);
    this.currentUserSubject.next(response.user);
  }

  private loadUserFromStorage(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  private getTokenFromStorage(): string | null {
    return localStorage.getItem('token');
  }
}