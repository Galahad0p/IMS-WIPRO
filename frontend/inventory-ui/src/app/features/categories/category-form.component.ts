
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';

@Component({
  standalone: true,
  selector: 'app-category-form',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>New Category</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Name<input formControlName="name" required /></label>
      <button type="submit" [disabled]="form.invalid">Save</button>
    </form>
  `
})
export class CategoryFormComponent {
  private fb = inject(FormBuilder);
  private svc = inject(CategoryService);
  private router = inject(Router);

  form = this.fb.group({ name: ['', Validators.required] });

  submit() {
    this.svc.create(this.form.getRawValue() as any).subscribe(_ => this.router.navigateByUrl('/categories'));
  }
}
