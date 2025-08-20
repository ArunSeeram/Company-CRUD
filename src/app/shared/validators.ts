import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';


export const pastDateValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
const value = control.value;
if (!value) return null;
const d = new Date(value);
const today = new Date();
if (isNaN(d.getTime())) return { dateInvalid: true };
return d.getTime() < today.getTime() ? null : { notPast: true };
};


export const phoneMaxLenValidator = (max = 15): ValidatorFn => (control: AbstractControl) => {
if (!control.value) return { required: true };
const s = String(control.value);
return s.length <= max ? null : { maxLength: { requiredLength: max, actualLength: s.length } };
};