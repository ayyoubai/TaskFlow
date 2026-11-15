
import { Component } from '@angular/core';
import { Home } from './home/home.component';
import { About } from './about/about.component';
import { TaskList } from './task-list/task-list.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Home, About, TaskList,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  title = 'TaskFlow';

  canDelete = false;

  rename() {
    this.title = 'Mes tâches';
  }

}
