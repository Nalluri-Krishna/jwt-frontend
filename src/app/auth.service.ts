import { Injectable, computed, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

export interface LoginResponse {
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'https://gat4odde7k.execute-api.us-east-1.amazonaws.com/prod';
  private jwtToken = signal<string | null>(localStorage.getItem('token'));

  readonly isAuthenticated = computed(() => this.jwtToken() !== null);

  readonly token = computed(() => this.jwtToken());

  login(credentials: LoginCredentials) {
    return this.http.post<LoginResponse>(this.apiUrl + '/login', credentials).pipe(
      tap(response => {
        this.jwtToken.set(response.token);
        localStorage.setItem('token', response.token);
      })
    );
  }

}