import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';



@Component({
selector: 'app-shell',
standalone: true,
imports: [RouterOutlet, RouterLink, MatSidenavModule, MatToolbarModule, MatListModule, MatIconModule],
 template: `
    <mat-sidenav-container class="h-screen">
      <mat-sidenav mode="side" opened class="w-64">
        <mat-toolbar color="primary">Company Admin</mat-toolbar>
        <mat-nav-list>
          <a mat-list-item routerLink="/companies">
            <mat-icon>list</mat-icon>&nbsp;Company List
          </a>
          <a mat-list-item routerLink="/companies/new">
            <mat-icon>add_business</mat-icon>&nbsp;New Company
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar color="primary">Assignment – CRUD</mat-toolbar>
        <div class="p-6">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
styles: [`
.h-screen { height: 100vh; }
.w-64 { width: 16rem; }
.p-6 { padding: 1.5rem; }
`]
})
export class ShellComponent {}