import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordStrengthValidator(c: AbstractControl): ValidationErrors | null {
  const v = c.value;
  if (!v) return null;
  const s = String(v);
  const err: ValidationErrors = {};
  if (s.length < 6) err['minLen'] = true;
  if (!/[A-Z]/.test(s)) err['upper'] = true;
  if (!/[a-z]/.test(s)) err['lower'] = true;
  if (!/[0-9]/.test(s)) err['num'] = true;
  if (!/[^A-Za-z0-9\s]/.test(s)) err['special'] = true;
  if (/\s/.test(s)) err['space'] = true;
  return Object.keys(err).length ? err : null;
}
