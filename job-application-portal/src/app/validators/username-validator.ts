import { AbstractControl, ValidationErrors } from '@angular/forms';

export function usernameValidator(c: AbstractControl): ValidationErrors | null {
  const v = c.value;
  if (!v) return null;
  const s = String(v);
  if (/\s/.test(s)) return { hasSpace: true };
  if (!/^[A-Za-z]/.test(s)) return { startLetter: true };
  if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(s)) return { badChars: true };
  return null;
}
