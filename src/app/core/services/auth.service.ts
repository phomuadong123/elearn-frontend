import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'instructor' | 'admin';
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private readonly API_URL = environment.apiUrl;
  private readonly AUTH_KEY = 'elearn_auth';

  constructor(private http: HttpClient) {
    this.loadStoredAuth();
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/login`, { email, password })
      .pipe(
        tap(response => this.setAuthData(response))
      );
  }

  register(userData: Partial<User> & { password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/register`, userData)
      .pipe(
        tap(response => this.setAuthData(response))
      );
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    const authData = this.getStoredAuthData();
    return authData?.token || null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  refreshToken(): Observable<AuthResponse> {
    const authData = this.getStoredAuthData();
    if (!authData?.refreshToken) {
      throw new Error('No refresh token available');
    }

    return this.http.post<AuthResponse>(`${this.API_URL}/auth/refresh`, {
      refreshToken: authData.refreshToken
    }).pipe(
      tap(response => this.setAuthData(response))
    );
  }

  private setAuthData(response: AuthResponse): void {
    localStorage.setItem(this.AUTH_KEY, JSON.stringify(response));
    this.currentUserSubject.next(response.user);
  }

  private loadStoredAuth(): void {
    const authData = this.getStoredAuthData();
    if (authData?.user && authData?.token) {
      this.currentUserSubject.next(authData.user);
    }
  }

  private getStoredAuthData(): AuthResponse | null {
    try {
      const stored = localStorage.getItem(this.AUTH_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }
}
