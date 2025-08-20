import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Company } from '../models/company.model';


@Injectable({ providedIn: 'root' })
export class CompanyService {
private readonly STORAGE_KEY = 'company_crud_companies_v1';
private _companies$ = new BehaviorSubject<Company[]>(this.load());
companies$ = this._companies$.asObservable();


private load(): Company[] {
try {
const raw = localStorage.getItem(this.STORAGE_KEY);
return raw ? JSON.parse(raw) : [];
} catch {
return [];
}
}


private persist(list: Company[]) {
localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
this._companies$.next(list);
}


list(): Company[] { return this._companies$.getValue(); }


get(id: string): Company | undefined { return this.list().find(c => c.id === id); }


add(company: Company) { this.persist([company, ...this.list()]); }


update(id: string, patch: Partial<Company>) {
const updated = this.list().map(c => c.id === id ? { ...c, ...patch } : c);
this.persist(updated);
}


remove(id: string) { this.persist(this.list().filter(c => c.id !== id)); }
}