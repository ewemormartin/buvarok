import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // 'App' helyett 'AppComponent'

bootstrapApplication(AppComponent, appConfig) // Itt is 'AppComponent'
  .catch((err) => console.error(err));