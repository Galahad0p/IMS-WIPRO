import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <h1>Login</h1>

        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <label for="username">Username</label>
          <input id="username" type="text" formControlName="username" placeholder="Enter username" required />

          <label for="password">Password</label>
          <input id="password" type="password" formControlName="password" placeholder="Enter password" required />

          <button type="submit" class="btn btn-brand" [disabled]="form.invalid">Login</button>

          <p style="margin-top:.75rem;">
            New here? <a routerLink="/register">Create an account</a>
          </p>

          <p *ngIf="error" style="color:#dc2626;margin-top:.5rem">{{ error }}</p>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  error = '';

  form = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  submit() {
    if (this.form.invalid) return;
    const { username, password } = this.form.getRawValue();
    this.auth.login(username!, password!).subscribe({
      next: user => {
        if (user) this.router.navigateByUrl('/');
        else this.error = 'Invalid credentials';
      },
      error: () => this.error = 'Server error. Is the backend running on :8089?'
    });
  }
}
