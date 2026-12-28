import { Component, effect, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
})
export class TaskList {
  // On récupère le service partagé (une seule instance dans l'application).
  private taskService = inject(TaskService);

  // Le composant lit la liste, le service gère les données.
  readonly tasks = this.taskService.tasks;

  newTaskTitle = '';

  constructor() {
    // effect() se relance chaque fois que tasks() change.
    effect(() => {
      console.log(`Le signal tasks a change : ${this.tasks().length} tache(s).`);
    });
  }

  addTask(): void {
    this.taskService.add(this.newTaskTitle);
    this.newTaskTitle = '';
  }

  toggleTask(taskId: number): void {
    this.taskService.toggle(taskId);
  }

  deleteTask(taskId: number): void {
    this.taskService.remove(taskId);
  }

  clearTasks(): void {
    this.taskService.clear();
  }
}
