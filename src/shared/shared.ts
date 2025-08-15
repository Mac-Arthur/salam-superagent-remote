import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  NgClass,
  NgStyle,
  NgIf,
  NgFor,
} from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


export const Shared = [
  CommonModule,
  NgClass,
  NgStyle,
  NgIf,
  NgFor,
  CurrencyPipe,
  DatePipe,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  FormsModule,
  ReactiveFormsModule,
];
