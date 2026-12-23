import { AbstractControl, ValidationErrors } from '@angular/forms';

export function emailDomainValidator(domains: string[]) {
  return (c: AbstractControl): ValidationErrors | null => {
    const v = c.value;
    if (!v || !String(v).includes('@')) return null;
    const d = String(v).split('@').pop()?.toLowerCase() || '';
    return domains.includes(d) ? null : { invalidDomain: true };
  };
}
