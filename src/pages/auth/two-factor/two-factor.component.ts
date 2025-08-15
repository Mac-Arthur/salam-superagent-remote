import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';
import { BaseResponse } from '../../../models/baseResponse';

@Component({
  selector: 'app-two-factor',
  imports: [],
  templateUrl: './two-factor.component.html',
  styleUrl: './two-factor.component.css',
})
export class TwoFactorComponent {
  private router = inject(Router);
  public authService = inject(AuthService);
  isLoading = false;
  errorMessage = '';
  token: string = '';

  validateToken() {
    if (this.token) {
      this.authService.twoFactor(this.token).subscribe({
        next: (res: BaseResponse<any>) => {
          if (res.responseCode === 0 && res.data) {
            const { token, firstName, lastName, permissions,forceChangePassword } = res.data;
            this.authService.loginSuccess(
              token,
              firstName,
              lastName,
              permissions || []
            );
           if (forceChangePassword === true) {
             this.router.navigateByUrl('/changePassword');
           } else {
             this.router.navigateByUrl('/home');
           }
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
}
