import { Component } from '@angular/core';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserList {
  // 1. Dichiariamo il nostro vettore di stringhe
  names: string[]; 

  constructor() {
    // 2. Riempiamo il vettore con i nomi
    this.names = ['Ari', 'Carlos', 'Felipe', 'Nate']; 
  }
}