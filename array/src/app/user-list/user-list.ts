import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-item',
  standalone: true,
  template: `
    user-item -- Ecco la proprità name: {{ name() }}
  `,
  styles: [`
    :host {
      display: block;
      font-weight: bold;
      font-size: 1.5rem;
      margin-bottom: 20px;
    }
  `]
})
export class UserItem {
  // Input moderno per ricevere il nome dal componente padre
  name = input<string>(''); 
}