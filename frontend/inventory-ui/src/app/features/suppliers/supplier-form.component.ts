
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierService } from '../../services/supplier.service';

@Component({
  standalone: true,
  selector: 'app-supplier-form',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>New Supplier</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <div class="grid">
        <label>Name<input formControlName="name" required /></label>
        <label>Contact<input formControlName="contact" required /></label>
      </div>
      <button type="submit" [disabled]="form.invalid">Save</button>
    </form>
  `
})
export class SupplierFormComponent {
  private fb = inject(FormBuilder);
  private svc = inject(SupplierService);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', Validators.required],
    contact: ['', Validators.required]
  });

  submit() {
    this.svc.create(this.form.getRawValue() as any).subscribe(_ => this.router.navigateByUrl('/suppliers'));
  }
}
