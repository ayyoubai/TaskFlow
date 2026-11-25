import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskList {
  // La liste est reactive : dans le HTML, on la lit avec tasks().
  readonly tasks = signal<Task[]>([]);
  newTaskTitle = '';

  constructor() {
    // set() remplace toute la valeur du signal : ici, l'initialisation.
    this.tasks.set([
      { id: 1, title: 'Lire le cours Angular', completed: false },
      { id: 2, title: 'Installer le CLI', completed: false }
    ]);

    // effect() se relance chaque fois que tasks() change.
    effect(() => {
      console.log(`Le signal tasks a change : ${this.tasks().length} tache(s).`);
    });
  }

  addTask(): void {
    const title = this.newTaskTitle.trim();
    if (!title) return;

    // update() recoit l'ancienne liste et retourne une nouvelle liste.
    // ...previousTasks garde les taches deja presentes.
    this.tasks.update((previousTasks) => [
      ...previousTasks,
      {
        id: Date.now(),
        title,
        completed: false
      }
    ]);
    this.newTaskTitle = '';
  }

  toggleTask(taskId: number): void {
    this.tasks.update((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  deleteTask(taskId: number): void {
    // update() conserve toutes les taches sauf celle a supprimer.
    this.tasks.update((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  }

  clearTasks(): void {
    // set() remplace entierement la liste par une liste vide.
    this.tasks.set([]);
  }
}
