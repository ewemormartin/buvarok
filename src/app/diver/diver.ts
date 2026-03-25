/*
* File: diver.ts
* Author: Ewemor Martin
* Copyright: 2026, Ewemor Martin
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/ewemormartin/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-diver',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './diver.html',
  styleUrls: ['./diver.css']
})
export class DiverComponent {
  searchText: string = '';

  buvarok = [
    { id: 1, nev: "Berta Evelin", kor: 28, neme: "nő", magassag: 170 },
    { id: 2, nev: "Tingó Lajos", kor: 32, neme: "férfi", magassag: 183 },
    { id: 3, nev: "Csaló Ferenc", kor: 28, neme: "férfi", magassag: 178 },
    { id: 4, nev: "Csadi Borbála", kor: 31, neme: "nő", magassag: 168 }
  ];

  get filteredBuvarok() {
    return this.buvarok.filter(buvar => 
      buvar.nev.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}