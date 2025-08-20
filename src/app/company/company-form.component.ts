import { Component, OnInit, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import { CompanyService } from '../services/company.service';
import { Company, EmployeeInfo } from '../models/company.model';
import { pastDateValidator, phoneMaxLenValidator } from '../shared/validators';


const DESIGNATIONS = ['Developer','Manager','System Admin','Team Lead','PM'] as const;
const SKILLS = ['Java','Angular','CSS','HTML','JavaScript','UI','SQL','React','PHP','GIT','AWS','Python','Django','C','C++','C#','Unity','R','AI','NLP','Photoshop','Node.js'];


@Component({
    standalone: true,
selector: 'app-company-form',
imports: [
CommonModule, ReactiveFormsModule,
MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule,
MatDatepickerModule, MatNativeDateModule, MatSnackBarModule, ScrollingModule
],
template: `
<h2 class="m-0">{{isEdit() ? 'Edit Company' : 'New Company'}}</h2>


<form [formGroup]="form" (ngSubmit)="onSubmit()" class="grid gap-4 mt-4">
<!-- Company Basic Info -->
<section class="grid gap-3">
<h3>Company Basic Info</h3>
<div class="grid md:grid-cols-2 gap-4">
<mat-form-field appearance="outline">
<mat-label>Company Name</mat-label>
<input matInput formControlName="companyName" maxlength="50" required>
<mat-hint align="end">{{form.get('companyName')?.value?.length || 0}} / 50</mat-hint>
<mat-error *ngIf="form.get('companyName')?.hasError('required')">Required</mat-error>
</mat-form-field>
   <mat-form-field appearance="outline">
<mat-label>Email</mat-label>
<input matInput type="email" formControlName="email" maxlength="100" required>
<mat-hint align="end">{{form.get('email')?.value?.length || 0}} / 100</mat-hint>
<mat-error *ngIf="form.get('email')?.hasError('email')">Invalid email</mat-error>
<mat-error *ngIf="form.get('email')?.hasError('required')">Required</mat-error>
</mat-form-field>

<mat-form-field class="md:col-span-2" appearance="outline">
<mat-label>Company Address</mat-label>
<textarea matInput formControlName="address" rows="2"></textarea>
</mat-form-field>

 
<mat-form-field appearance="outline">
<mat-label>Phone Number</mat-label>
<input matInput formControlName="phoneNumber" maxlength="15" required>
<mat-hint align="end">{{form.get('phoneNumber')?.value?.length || 0}} / 15</mat-hint>
<mat-error *ngIf="form.get('phoneNumber')?.hasError('required')">Required</mat-error>
<mat-error *ngIf="form.get('phoneNumber')?.hasError('maxLength')">Max 15 chars</mat-error>
</mat-form-field>
</div>
</section>

<!-- Employee Info Array -->
<section class="grid gap-3">
<div class="flex items-center gap-3">
<h3 class="m-0">Employee Info</h3>
<button mat-stroked-button color="primary" type="button" (click)="addEmployee()"><mat-icon>person_add</mat-icon>&nbsp;Add Employee</button>
</div>


<div formArrayName="empInfo" class="grid gap-6">
<div *ngFor="let emp of empInfo.controls; let i = index" [formGroupName]="i" class="p-4 border rounded-md">
<div class="flex justify-between items-center mb-2">
<h4 class="m-0">Employee {{i+1}}</h4>
<button mat-icon-button color="warn" type="button" (click)="removeEmployee(i)" aria-label="Remove employee"><mat-icon>close</mat-icon></button>
</div>


<div class="grid md:grid-cols-3 gap-4">
<mat-form-field appearance="outline">
<mat-label>Employee Name</mat-label>
<input matInput formControlName="empName" maxlength="25" required>
<mat-hint align="end">{{emp.get('empName')?.value?.length || 0}} / 25</mat-hint>
<mat-error *ngIf="emp.get('empName')?.hasError('required')">Required</mat-error>
</mat-form-field>

<mat-form-field appearance="outline">
<mat-label>Designation</mat-label>
<mat-select formControlName="designation" required>
<mat-option *ngFor="let d of designations" [value]="d">{{d}}</mat-option>
</mat-select>
</mat-form-field>


<mat-form-field appearance="outline">
  <mat-label>Join Date</mat-label>
  <input matInput [matDatepicker]="picker" formControlName="joinDate" required>
  <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
  <mat-datepicker #picker></mat-datepicker>
  <mat-error *ngIf="emp.get('joinDate')?.hasError('notPast')">
    Date must be in the past
  </mat-error>
</mat-form-field>


<mat-form-field appearance="outline">
<mat-label>Email</mat-label>
<input matInput type="email" formControlName="email" maxlength="100" required>
<mat-hint align="end">{{emp.get('email')?.value?.length || 0}} / 100</mat-hint>
</mat-form-field>


<mat-form-field appearance="outline">
<mat-label>Phone Number</mat-label>
<input matInput formControlName="phoneNumber" maxlength="15" required>
<mat-hint align="end">{{emp.get('phoneNumber')?.value?.length || 0}} / 15</mat-hint>
</mat-form-field>
</div>


<!-- Skills Block -->
<div class="mt-4">
<div class="flex items-center gap-3 mb-2">
<h5 class="m-0">Skills</h5>
<button mat-stroked-button type="button" (click)="addSkill(i)"><mat-icon>add</mat-icon>Add Skill</button>
</div>
<div formArrayName="skillInfo" class="grid gap-3">
<div *ngFor="let s of skillsArray(i).controls; let si = index" [formGroupName]="si" class="grid md:grid-cols-3 gap-3 items-end">
<mat-form-field appearance="outline">
<mat-label>Skill</mat-label>


<!-- Virtual scroll inside select -->
<mat-select formControlName="skillName" required>
<cdk-virtual-scroll-viewport itemSize="36" style="height: 200px">
<mat-option *cdkVirtualFor="let sk of skills" [value]="sk">{{sk}}</mat-option>
</cdk-virtual-scroll-viewport>
</mat-select>
</mat-form-field>
<mat-form-field appearance="outline">
<mat-label>Rating (1-5)</mat-label>
<input matInput type="number" formControlName="skillRating" min="1" max="5" required>
</mat-form-field>
<button mat-icon-button color="warn" type="button" (click)="removeSkill(i, si)" aria-label="Remove skill"><mat-icon>delete</mat-icon></button>
</div>
</div>
</div>

<!-- Education Block -->
<div class="mt-4">
<div class="flex items-center gap-3 mb-2">
<h5 class="m-0">Education</h5>
<button mat-stroked-button type="button" (click)="addEdu(i)"><mat-icon>add</mat-icon>Add Education</button>
</div>
<div formArrayName="educationInfo" class="grid gap-3">
<div *ngFor="let e of eduArray(i).controls; let ei = index" [formGroupName]="ei" class="grid md:grid-cols-3 gap-3 items-end">
<mat-form-field appearance="outline">
<mat-label>School/College</mat-label>
<input matInput formControlName="instituteName" maxlength="50" required>
</mat-form-field>
<mat-form-field appearance="outline">
<mat-label>Course Name</mat-label>
<input matInput formControlName="courseName" maxlength="25" required>
</mat-form-field>
<mat-form-field appearance="outline">
<mat-label>Completed (Month Year)</mat-label>
<input matInput formControlName="completedYear" placeholder="e.g., Mar 2021" required>
</mat-form-field>
<button mat-icon-button color="warn" type="button" (click)="removeEdu(i, ei)" aria-label="Remove education"><mat-icon>delete</mat-icon></button>
</div>
</div>
</div>

</div>
</div>
</section>


<div class="flex gap-3">
<button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">Save</button>
<a mat-button routerLink="/companies">Cancel</a>
</div>
</form>
`,

styles: [`
.grid { display: grid; }
.gap-3 { gap: .75rem; }
.gap-4 { gap: 1rem; }
.gap-6 { gap: 1.5rem; }
.mt-4 { margin-top: 1rem; }
.mb-2 { margin-bottom: .5rem; }
.m-0 { margin: 0; }
.p-4 { padding: 1rem; }
.border { border: 1px solid rgba(0,0,0,.12); }
.rounded-md { border-radius: .5rem; }
.flex { display: flex; }
.items-center { align-items: center; }
.items-end { align-items: end; }
.justify-between { justify-content: space-between; }
.md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0,1fr)); }
.md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0,1fr)); }
.md\:col-span-2 { grid-column: span 2 / span 2; }
`]
})

export class CompanyFormComponent implements OnInit {
private fb = inject(FormBuilder);
private svc = inject(CompanyService);
private snack = inject(MatSnackBar);
private router = inject(Router);
private route = inject(ActivatedRoute);


designations = [...DESIGNATIONS];
skills = [...SKILLS];


isEdit = signal(false);
currentId = signal<string | null>(null);


form = this.fb.group({
companyName: ['', [Validators.required, Validators.maxLength(50)]],
address: [''],
email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
phoneNumber: ['', [Validators.required, phoneMaxLenValidator(15)]],
empInfo: this.fb.array<FormGroup>([]),
});

get empInfo() { return this.form.get('empInfo') as FormArray<FormGroup>; }


ngOnInit() {
const id = this.route.snapshot.paramMap.get('id');
if (id) {
const existing = this.svc.get(id);
if (existing) {
this.isEdit.set(true);
this.currentId.set(id);
this.form.patchValue({
companyName: existing.companyName,
address: existing.address || '',
email: existing.email,
phoneNumber: existing.phoneNumber,
});
existing.empInfo.forEach(e => this.empInfo.push(this.createEmpGroup(e)));
}
} else {

    // start with one employee row by default (optional)
this.addEmployee();
}
}


createEmpGroup(e?: Partial<EmployeeInfo>) {
return this.fb.group({
empName: [e?.empName || '', [Validators.required, Validators.maxLength(25)]],
designation: [e?.designation || 'Developer', Validators.required],
joinDate: [e?.joinDate || '', [Validators.required, pastDateValidator]],
email: [e?.email || '', [Validators.required, Validators.email, Validators.maxLength(100)]],
phoneNumber: [e?.phoneNumber || '', [Validators.required, phoneMaxLenValidator(15)]],
skillInfo: this.fb.array<FormGroup>((e?.skillInfo || []).map(s => this.createSkillGroup(s))) as FormArray,
educationInfo: this.fb.array<FormGroup>((e?.educationInfo || []).map(ed => this.createEduGroup(ed))) as FormArray,
});
}

skillsArray(i: number) { return (this.empInfo.at(i).get('skillInfo') as FormArray<FormGroup>); }
eduArray(i: number) { return (this.empInfo.at(i).get('educationInfo') as FormArray<FormGroup>); }


createSkillGroup(s?: any) { return this.fb.group({ skillName: [s?.skillName || '', Validators.required], skillRating: [s?.skillRating ?? 1, [Validators.required, Validators.min(1), Validators.max(5)]] }); }
createEduGroup(e?: any) { return this.fb.group({ instituteName: [e?.instituteName || '', [Validators.required, Validators.maxLength(50)]], courseName: [e?.courseName || '', [Validators.required, Validators.maxLength(25)]], completedYear: [e?.completedYear || '', Validators.required] }); }


addEmployee() { this.empInfo.push(this.createEmpGroup({ skillInfo: [], educationInfo: [] })); }
removeEmployee(i: number) { this.empInfo.removeAt(i); }


addSkill(i: number) { this.skillsArray(i).push(this.createSkillGroup()); }
removeSkill(i: number, si: number) { this.skillsArray(i).removeAt(si); }


addEdu(i: number) { this.eduArray(i).push(this.createEduGroup()); }
removeEdu(i: number, ei: number) { this.eduArray(i).removeAt(ei); }


onSubmit() {
if (this.form.invalid) { this.form.markAllAsTouched(); return; }

const raw = this.form.getRawValue();
const payload: Company = {
id: this.currentId() ?? crypto.randomUUID(),
companyName: raw.companyName!,
address: raw.address ?? '',
email: raw.email!,
phoneNumber: raw.phoneNumber!,
createdAt: new Date().toISOString(),
empInfo: raw.empInfo!.map((e: any) => ({
...e,
joinDate: e.joinDate ? new Date(e.joinDate).toLocaleDateString('en-GB') : '',
skillInfo: e.skillInfo || [],
educationInfo: e.educationInfo || [],
}))
};

if (this.isEdit()) {
this.svc.update(payload.id, payload);
} else {
this.svc.add(payload);
}


this.snack.open('Company details saved successfully.', 'Close', { duration: 2500 });
this.router.navigate(['/companies']);
}
}