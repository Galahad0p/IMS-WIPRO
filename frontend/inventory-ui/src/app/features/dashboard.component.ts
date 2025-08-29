
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';
import { CategoryService } from '../services/category.service';
import { SupplierService } from '../services/supplier.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  template: `
    <h2>Dashboard</h2>
    <div class="grid">
      <article class="card">
        <header><strong>Products</strong></header>
        <p>{{productsCount}} total</p>
      </article>
      <article class="card">
        <header><strong>Categories</strong></header>
        <p>{{categoriesCount}} total</p>
      </article>
      <article class="card">
        <header><strong>Suppliers</strong></header>
        <p>{{suppliersCount}} total</p>
      </article>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private productSvc = inject(ProductService);
  private categorySvc = inject(CategoryService);
  private supplierSvc = inject(SupplierService);

  productsCount = 0;
  categoriesCount = 0;
  suppliersCount = 0;

  ngOnInit() {
    this.productSvc.getAll().subscribe(list => this.productsCount = list.length);
    this.categorySvc.getAll().subscribe(list => this.categoriesCount = list.length);
    this.supplierSvc.getAll().subscribe(list => this.suppliersCount = list.length);
  }
}
