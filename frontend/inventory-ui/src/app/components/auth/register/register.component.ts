
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <h2>Register</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Username
        <input type="text" formControlName="username" required>
      </label>
      <label>Password
        <input type="password" formControlName="password" required>
      </label>
      <button type="submit" [disabled]="form.invalid">Create Account</button>
      <p *ngIf="message" style="color:#16a34a">{{message}}</p>
    </form>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  message = '';

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  submit() {
    const { username, password } = this.form.getRawValue();
    this.auth.register(username!, password!).subscribe(_ => {
      this.message = 'Registered! You can log in now.';
      this.router.navigateByUrl('/login');
    });
  }
}
