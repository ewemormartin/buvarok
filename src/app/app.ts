/*
* File: app.ts
* Author: Ewemor Martin
* Copyright: 2026, Ewemor Martin
* Group: Szoft II-N
* Date: 2026-03-11
* Github: https://github.com/ewemormartin/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}