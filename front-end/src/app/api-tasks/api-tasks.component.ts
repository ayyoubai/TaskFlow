import { Component, inject, signal } from '@angular/core';
import { ApiService } from '../services/api.service';
import { ApiTodo } from '../models/api-todo.model';

@Component({
  selector: 'app-api-tasks',
  templateUrl: './api-tasks.component.html',
  styleUrl: './api-tasks.component.scss',
})
export class ApiTasks {
  private apiService = inject(ApiService);

  todos = signal<ApiTodo[]>([]);
  loading = signal(false);
  error = signal('');

  constructor() {
    this.loadTodos();
  }

  loadTodos(): void {
    this.loading.set(true);
    this.error.set('');

    this.apiService.getTodos().subscribe({
      next: (todos) => {
        this.todos.set(todos);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les données de l’API.');
        this.loading.set(false);
      },
    });
  }
}
