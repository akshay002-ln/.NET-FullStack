import { AbstractControl, ValidationErrors } from '@angular/forms';

export function nameValidator(c: AbstractControl): ValidationErrors | null {
  const v = c.value;
  if (!v) return null;
  if (!String(v).trim() || !/^[A-Za-z ]+$/.test(String(v))) {
    return { invalidName: true };
  }
  return null;
}
