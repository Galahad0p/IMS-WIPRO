
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: 'app-product-list',
  template: `
    <div class="grid">
      <h2>Products</h2>
      <div class="text-right">
        <a routerLink="/products/new" role="button" class="btn-brand">+ New</a>
      </div>
    </div>
    <table role="grid">
      <thead>
        <tr><th>ID</th><th>Name</th><th>Qty</th><th>Price</th><th>Category</th><th>Supplier</th><th>Actions</th></tr>
      </thead>
      <tbody>
        <tr *ngFor="let p of products">
          <td>{{p.id}}</td>
          <td>{{p.name}}</td>
          <td>{{p.quantity}}</td>
          <td>{{p.price | number:'1.2-2'}}</td>
          <td>{{p.categoryId || '-'}}</td>
          <td>{{p.supplierId || '-'}}</td>
          <td class="actions">
            <!-- Uncomment when PUT exists:
            <a [routerLink]="['/products', p.id, 'edit']" role="button" class="secondary">Edit</a> -->
            <button class="contrast" (click)="remove(p)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class ProductListComponent implements OnInit {
  private svc = inject(ProductService);
  products: Product[] = [];

  ngOnInit() {
    this.load();
  }

  load() { this.svc.getAll().subscribe(res => this.products = res); }

  remove(p: Product) {
    if (!p.id) return;
    if (confirm(`Delete product "${p.name}"?`)) {
      this.svc.delete(p.id).subscribe(() => this.load());
    }
  }
}
