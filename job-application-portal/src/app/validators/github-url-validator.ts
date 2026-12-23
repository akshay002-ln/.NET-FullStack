import { AbstractControl, ValidationErrors } from '@angular/forms';

export function githubUrlValidator(c: AbstractControl): ValidationErrors | null {
  const v = String(c.value || '').trim();
  if (!v) return null;
  return /^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(v)
    ? null
    : { invalidUrl: true };
}
