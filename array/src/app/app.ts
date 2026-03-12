import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserItem } from './user-list/user-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('array');
}
