import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordMatchValidator(g: AbstractControl): ValidationErrors | null {
  const p = g.get('password')?.value;
  const cp = g.get('confirmPassword')?.value;
  if (!p || !cp) return null;
  return p === cp ? null : { mismatch: true };
}
