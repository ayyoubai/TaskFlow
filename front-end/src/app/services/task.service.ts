import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

/**
 * Service partagé pour gérer les tâches.
 * providedIn: 'root' => une seule instance pour toute l'application.
 */
@Injectable({ providedIn: 'root' })
export class TaskService {
  // L'état est privé : seul le service peut le modifier.
  private state = signal<Task[]>([
    { id: 1, title: 'Lire le cours Angular', completed: false },
    { id: 2, title: 'Installer le CLI', completed: false },
  ]);

  // Les composants lisent une version en lecture seule.
  readonly tasks = this.state.asReadonly();

  add(title: string): void {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    this.state.update((tasks) => [
      ...tasks,
      { id: Date.now(), title: cleanTitle, completed: false },
    ]);
  }

  toggle(taskId: number): void {
    this.state.update((tasks) =>
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  remove(taskId: number): void {
    this.state.update((tasks) => tasks.filter((task) => task.id !== taskId));
  }

  clear(): void {
    this.state.set([]);
  }
}
