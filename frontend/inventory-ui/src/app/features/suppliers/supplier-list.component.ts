
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SupplierService } from '../../services/supplier.service';
import { Supplier } from '../../models/supplier.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: 'app-supplier-list',
  template: `
    <div class="grid">
      <h2>Suppliers</h2>
      <div class="text-right"><a routerLink="/suppliers/new" role="button" class="btn-brand">+ New</a></div>
    </div>
    <table role="grid">
      <thead><tr><th>ID</th><th>Name</th><th>Contact</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let s of suppliers">
          <td>{{s.id}}</td>
          <td>{{s.name}}</td>
          <td>{{s.contact}}</td>
          <td class="actions">
            <button class="contrast" (click)="remove(s)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class SupplierListComponent implements OnInit {
  private svc = inject(SupplierService);
  suppliers: Supplier[] = [];

  ngOnInit(){ this.load(); }
  load(){ this.svc.getAll().subscribe(res => this.suppliers = res); }
  remove(s: Supplier) {
    if (!s.id) return;
    if (confirm(`Delete supplier "${s.name}"?`)) {
      this.svc.delete(s.id).subscribe(() => this.load());
    }
  }
}
