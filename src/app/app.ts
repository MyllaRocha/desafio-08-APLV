import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { AssistenteIa } from './components/assistente-ia/assistente-ia';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Footer,
    AssistenteIa
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}