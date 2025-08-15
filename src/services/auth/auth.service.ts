import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { BaseResponse } from '../../models/baseResponse';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  token = signal<string | null>(null);
  firstName = signal<string | null>(null);
  lastName = signal<string | null>(null);
  permissions = signal<string[]>([]);
  private http = inject(HttpClient);
  private router = inject(Router);
  url = '';

  login(username: string, password: string): Observable<BaseResponse<any>> {
    return this.http.post<BaseResponse<any>>(`${this.url}/login`, {
      username,
      password,
    });
  }

  // --- TWO FACTOR AUTH ---
  twoFactor(otpToken: string): Observable<BaseResponse<any>> {
    return this.http.post<BaseResponse<any>>(`${this.url}/twofactor`, {
      token: otpToken,
    });
  }

  //if login is successful-------
  loginSuccess(
    token: string,
    firstName: string,
    lastName: string,
    permissions: string[]
  ) {
    this.token.set(token);
    this.firstName.set(firstName);
    this.lastName.set(lastName);
    this.permissions.set(permissions);

    localStorage.setItem('token', token);
    localStorage.setItem('firstName', firstName);
    localStorage.setItem('lastName', lastName);
    localStorage.setItem('permissions', JSON.stringify(permissions));
  }

  //get from local storage
  loadFromStorage() {
    this.token.set(localStorage.getItem('token'));
    this.firstName.set(localStorage.getItem('firstName'));
    this.lastName.set(localStorage.getItem('lastName'));
    const perms = localStorage.getItem('permissions');
    this.permissions.set(perms ? JSON.parse(perms) : []);
  }

  //permissions checker
  hasPermission(permission: string): boolean {
    return this.permissions().includes(permission);
  }

  //logout
  logout() {
    this.token.set(null);
    this.firstName.set(null);
    this.lastName.set(null);
    this.permissions.set([]);
    localStorage.clear();
    this.router.navigateByUrl('/login');
  }

  // --- IS AUTHENTICATED CHECK ---
  isAuthenticated(): boolean {
    return !!this.token() || !!localStorage.getItem('token');
  }
}
