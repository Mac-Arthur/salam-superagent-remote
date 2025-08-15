import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appSafeInput]',
})
export class SafeInputDirective {
  constructor() {}
  private allowedRegex = /^[a-zA-Z0-9 _@#.,:()\-]*$/;

  @HostListener('input', ['$event'])
  onInput(event: InputEvent): void {
    const input = event.target as HTMLInputElement | HTMLTextAreaElement;
    const filtered = input.value
      .split('')
      .filter((char) => this.allowedRegex.test(char))
      .join('');
    if (input.value !== filtered) {
      input.value = filtered;
      input.dispatchEvent(new Event('input')); // ensure ngModel/formControl updates
    }
  }
}
