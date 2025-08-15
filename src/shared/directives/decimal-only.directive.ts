import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appDecimalOnly]',
})
export class DecimalOnlyDirective {
  constructor() {}
  @HostListener('input', ['$event']) onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    // Allow only one decimal and max 2 decimals after
    const cleaned = value.match(/^\d*\.?\d{0,2}/)?.[0] || '';
    if (value !== cleaned) {
      input.value = cleaned;
      event.preventDefault();
    }
  }

  @HostListener('keypress', ['$event']) onKeyPress(event: KeyboardEvent) {
    const char = event.key;
    const input = event.target as HTMLInputElement;

    if (!/[0-9.]/.test(char) || (char === '.' && input.value.includes('.'))) {
      event.preventDefault();
    }
  }
}
