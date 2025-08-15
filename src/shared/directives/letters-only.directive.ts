import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appLettersOnly]',
})
export class LettersOnlyDirective {
  constructor() {}
  @HostListener('input', ['$event'])
  onInput(event: InputEvent): void {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^a-zA-Z\s\-]/g, '');
    if (input.value !== cleaned) {
      input.value = cleaned;
      input.dispatchEvent(new Event('input'));
    }
  }
}
