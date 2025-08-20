import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CompanyService } from '../services/company.service';
import { Company } from '../models/company.model';
import { ConfirmDialogComponent } from '../shared/confirm-dialog.component';
@Component({
standalone: true,
selector: 'app-company-list',
imports: [
  CommonModule, RouterLink, MatTableModule, MatIconModule,
  MatButtonModule, MatDialogModule, MatSnackBarModule
],
template: `

<div class="flex justify-between items-center mb-4">
<h2 class="m-0">Company List</h2>
<a mat-raised-button color="primary" routerLink="/companies/new">New Company</a>
</div>


<table mat-table [dataSource]="companies" class="mat-elevation-z2 w-full">
<ng-container matColumnDef="companyName">
<th mat-header-cell *matHeaderCellDef> Company Name </th>
<td mat-cell *matCellDef="let c"> {{c.companyName}} </td>
</ng-container>


<ng-container matColumnDef="email">
<th mat-header-cell *matHeaderCellDef> Email </th>
<td mat-cell *matCellDef="let c"> {{c.email}} </td>
</ng-container>


<ng-container matColumnDef="phoneNumber">
<th mat-header-cell *matHeaderCellDef> Phone Number </th>
<td mat-cell *matCellDef="let c"> {{c.phoneNumber}} </td>
</ng-container>


<ng-container matColumnDef="createdAt">
<th mat-header-cell *matHeaderCellDef> Created At </th>
<td mat-cell *matCellDef="let c"> {{c.createdAt | date:'medium'}} </td>
</ng-container>


<ng-container matColumnDef="action">
<th mat-header-cell *matHeaderCellDef> Action </th>
<td mat-cell *matCellDef="let c">
<button mat-icon-button color="primary" [routerLink]="['/companies', c.id, 'edit']" aria-label="Edit"><mat-icon>edit</mat-icon></button>
<button mat-icon-button color="warn" (click)="confirmDelete(c)" aria-label="Delete"><mat-icon>delete</mat-icon></button>
</td>
</ng-container>


<tr mat-header-row *matHeaderRowDef="displayed"></tr>
<tr mat-row *matRowDef="let row; columns: displayed;"></tr>
</table>


<p *ngIf="!companies.length" class="opacity-70 mt-4">No companies yet. Click "New Company" to add one.</p>
`
})
export class CompanyListComponent {
private svc = inject(CompanyService);
private dialog = inject(MatDialog);
private snack = inject(MatSnackBar);
companies: Company[] = this.svc.list();
displayed = ['companyName','email','phoneNumber','createdAt','action'];


confirmDelete(c: Company) {
this.dialog.open(ConfirmDialogComponent, { data: { title: 'Delete Company', message: `Delete ${c.companyName}?` }})
.afterClosed().subscribe(ok => {
if (ok) {
this.svc.remove(c.id);
this.companies = this.svc.list();
this.snack.open('Company deleted', 'Close', { duration: 2000 });
}
});
}
}