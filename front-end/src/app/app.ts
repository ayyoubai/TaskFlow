
import { Component, signal } from '@angular/core';
import { Home } from './home/home.component';
import { About } from './about/about.component';
import { TaskList } from './task-list/task-list.component';
import { ProfileForm } from './profile-form/profile-form.component';
import { Profile } from './models/profile.model';
import { Modal } from './modal/modal.component';
import { ApiTasks } from './api-tasks/api-tasks.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Home, About, TaskList, ProfileForm, Modal, ApiTasks, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  title = 'TaskFlow';

  canDelete = false;

  // Le parent garde le dernier profil reçu de l'enfant.
  lastProfile = signal<Profile | null>(null);
  modalOpen = signal(false);

  rename() {
    this.title = 'Mes tâches';
  }

  onProfileSaved(profile: Profile) {
    this.lastProfile.set(profile);
    this.modalOpen.set(true);
  }

  closeModal() {
    this.modalOpen.set(false);
  }

}
