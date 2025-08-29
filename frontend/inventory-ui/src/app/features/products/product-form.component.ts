
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  standalone: true,
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>New Product</h2>
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <div class="grid">
        <label>Name<input formControlName="name" required /></label>
        <label>Quantity<input type="number" formControlName="quantity" required /></label>
      </div>
      <div class="grid">
        <label>Price<input type="number" step="0.01" formControlName="price" required /></label>
        <label>Category ID<input type="number" formControlName="categoryId" /></label>
      </div>
      <div class="grid">
        <label>Supplier ID<input type="number" formControlName="supplierId" /></label>
      </div>
      <button type="submit" [disabled]="form.invalid">Save</button>
    </form>
  `
})
export class ProductFormComponent {
  private fb = inject(FormBuilder);
  private svc = inject(ProductService);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', Validators.required],
    quantity: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]],
    categoryId: [null as number | null],
    supplierId: [null as number | null],
  });

  submit() {
    if (this.form.invalid) return;
    this.svc.create(this.form.getRawValue() as any).subscribe(_ => {
      this.router.navigateByUrl('/products');
    });
  }
}
