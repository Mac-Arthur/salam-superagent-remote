import { Component, inject, OnInit } from '@angular/core';
import { Shared } from '../../../shared/shared';
import { AuthService } from '../../../services/auth/auth.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BaseResponse } from '../../../models/baseResponse';

@Component({
  selector: 'app-login',
  imports: [Shared],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private router = inject(Router);
  public authService = inject(AuthService);
  isLoading = false;
  errorMessage = '';

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', [
      Validators.required,
      Validators.maxLength(3),
    ]),
  });

  ngOnInit(): void {
    // Check if already logged in
    this.authService.loadFromStorage();
    if (this.authService.token()) {
      this.router.navigateByUrl('/home');
    }
  }

  login(): void {
    if (this.loginForm.valid) {
      const username = this.f.username.value!;
      const password = this.f.password.value!;

      this.isLoading = true;
      this.errorMessage = '';

      this.authService.login(username, password).subscribe({
        next: (res: BaseResponse<any>) => {
          if (res.responseCode === 0 && res.responseMessage === 'Successful') {
            this.router.navigateByUrl('/two-factor');
          } else {
            this.errorMessage = res.responseMessage || 'Invalid credentials';
          }
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Login error:', err);
          this.errorMessage = 'An error occurred during login.';
          this.isLoading = false;
        },
      });
    }
  }
  get f() {
    return this.loginForm.controls;
  }
}
