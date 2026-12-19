import { Component, computed, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Profile } from '../models/profile.model';

@Component({
  selector: 'app-profile-form',
  imports: [FormsModule],
  templateUrl: './profile-form.component.html',
  styleUrl: './profile-form.component.scss',
})
export class ProfileForm {
  // Input EMAIL : approche Signals
  email = signal('');
  emailValid = computed(() =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim()),
  );
  emailTouched = signal(false);
  emailError = computed(
    () =>
      this.emailTouched() &&
      (this.email().trim() === ''
        ? 'L’email est obligatoire.'
        : !this.emailValid()
          ? 'Format d’email invalide (ex : nom@domaine.com).'
          : ''),
  );

  onEmailInput(event: Event) {
    this.email.set((event.target as HTMLInputElement).value);
    this.emailTouched.set(true);
  }

  // Input NOM : approche Model (ngModel, template-driven)
  name = '';

  // output() : l'enfant envoie le résultat au parent.
  profileSaved = output<Profile>();

  submit() {
    this.emailTouched.set(true);
    if (!this.emailValid() || this.name.trim() === '') return;

    // On envoie les données au parent : il décide quoi en faire.
    this.profileSaved.emit({
      name: this.name.trim(),
      email: this.email().trim(),
    });
  }

  reset() {
    this.email.set('');
    this.emailTouched.set(false);
    this.name = '';
  }
}
