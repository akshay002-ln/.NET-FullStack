import { AbstractControl, ValidationErrors } from '@angular/forms';

export function minimumAgeValidator(min: number) {
  return (c: AbstractControl): ValidationErrors | null => {
    if (!c.value) return null;
    const p = String(c.value).split('-');
    const dob = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    if (dob > now) return { futureDate: true };
    let age = now.getFullYear() - dob.getFullYear();
    if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) {
      age--;
    }
    return age < min ? { minAge: true } : null;
  };
}
