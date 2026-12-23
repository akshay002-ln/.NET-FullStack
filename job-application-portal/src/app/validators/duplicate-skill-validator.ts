import { AbstractControl, FormArray, ValidationErrors } from '@angular/forms';

export function duplicateSkillValidator(c: AbstractControl): ValidationErrors | null {
  const arr = c as FormArray;
  const seen: string[] = [];
  for (const g of arr.controls) {
    const name = String(g.get('skillName')?.value || '').trim().toLowerCase();
    if (name && seen.includes(name)) return { duplicateSkill: true };
    if (name) seen.push(name);
  }
  return null;
}
