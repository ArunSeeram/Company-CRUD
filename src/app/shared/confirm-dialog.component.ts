import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';


@Component({
standalone: true,
selector: 'app-confirm-dialog',
imports: [CommonModule, MatDialogModule, MatButtonModule],
template: `
<h2 mat-dialog-title>{{data.title}}</h2>
<div mat-dialog-content>{{data.message}}</div>
<div mat-dialog-actions align="end">
<button mat-button mat-dialog-close>Cancel</button>
<button mat-raised-button color="warn" [mat-dialog-close]="true">Delete</button>
</div>
`
})
export class ConfirmDialogComponent {
constructor(@Inject(MAT_DIALOG_DATA) public data: {title: string; message: string}) {}
}