import { Routes } from '@angular/router';


export const routes: Routes = [
{
path: '',
loadComponent: () => import('./layout/shell.component').then(m => m.ShellComponent),
children: [
{ path: '', pathMatch: 'full', redirectTo: 'companies' },
{ path: 'companies', loadComponent: () => import('./company/company-list.component').then(m => m.CompanyListComponent) },
{ path: 'companies/new', loadComponent: () => import('./company/company-form.component').then(m => m.CompanyFormComponent) },
{ path: 'companies/:id/edit', loadComponent: () => import('./company/company-form.component').then(m => m.CompanyFormComponent) },
]
},
{ path: '**', redirectTo: '' }
];