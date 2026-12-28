import { Component, input, output } from '@angular/core';

/**
 * Fenêtre modale réutilisable.
 * - input() : reçoit le titre depuis le parent.
 * - ng-content : affiche le HTML écrit entre les balises <app-modal>.
 */
@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class Modal {
  title = input('');
  closed = output<void>();
}
