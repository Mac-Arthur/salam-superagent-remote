import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme/theme.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Shared } from '../../shared/shared';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [Shared],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
public themeService = inject(ThemeService)
public auth = inject(AuthService);
}
