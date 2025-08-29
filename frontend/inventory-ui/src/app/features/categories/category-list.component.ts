
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  selector: 'app-category-list',
  template: `
    <div class="grid">
      <h2>Categories</h2>
      <div class="text-right"><a routerLink="/categories/new" role="button" class="btn-brand">+ New</a></div>
    </div>
    <table role="grid">
      <thead><tr><th>ID</th><th>Name</th><th>Actions</th></tr></thead>
      <tbody>
        <tr *ngFor="let c of categories">
          <td>{{c.id}}</td>
          <td>{{c.name}}</td>
          <td class="actions">
            <button class="contrast" (click)="remove(c)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class CategoryListComponent implements OnInit {
  private svc = inject(CategoryService);
  categories: Category[] = [];

  ngOnInit() { this.load(); }
  load(){ this.svc.getAll().subscribe(res => this.categories = res); }
  remove(c: Category) {
    if (!c.id) return;
    if (confirm(`Delete category "${c.name}"?`)) {
      this.svc.delete(c.id).subscribe(() => this.load());
    }
  }
}
