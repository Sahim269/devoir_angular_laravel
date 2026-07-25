import { Injectable, signal } from '@angular/core';
import { User } from './user.model';
import { HttpClient } from '@angular/common/http';
import { catchError, firstValueFrom, of, switchMap, tap } from 'rxjs';

interface RegisterPlayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

interface LoginPlayload {
  email: string,
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUserSignal = signal<User | null>(null);
  readonly currentUser = this.currentUserSignal.asReadonly();

  constructor(
    private readonly http: HttpClient
  ) { }

  loadCurrentUser(): Promise<User | null> {
    return firstValueFrom(
      this.http.get<User>('/api/me').pipe(
        tap((user) => {
          this.currentUserSignal.set(user);
        }),
        catchError(() => {
          this.currentUserSignal.set(null);
          return of(null);
        }),
      ),
    );
  }

  csrf() {
    return this.http.get('/sanctum/csrf-cookie');
  }

  register(playload: RegisterPlayload) {
    return this.csrf().pipe(
      switchMap(() => this.http.post<User>('/api/register', playload)),
      tap((user) => {
        this.currentUserSignal.set(user);
        this.setToken(user.token)
      })
    );
  }

  login(playload: LoginPlayload) {
    return this.csrf().pipe(
      switchMap(() => this.http.post<User>('/api/login', playload)),
      tap((user) => {
        this.currentUserSignal.set(user);
        this.setToken(user.token)
        console.log('user', user)
      })
    );
  }

  logout() {
    return this.http.post('/api/logout', {}).pipe(
      tap(() => {
        this.currentUserSignal.set(null);
        this.deleteToken();
      })
    );
  }

  isAuthentificated() {
    return this.currentUser() !== null;
  }

  getToken(): string | undefined {
    return localStorage.getItem('token')?.toString();
  }

  setToken(token: string | undefined) {
    if (token)
      localStorage.setItem('token', token);
  }

  deleteToken() {
    localStorage.removeItem('token');
  }
}
