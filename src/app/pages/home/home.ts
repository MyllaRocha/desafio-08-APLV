import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { Carrossel } from '../../components/carrossel/carrossel';

import { Notificacoes } from '../../components/notificacoes/notificacoes';

import { NotificacoesService } from '../../services/notificacoes';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    Carrossel,
    Notificacoes
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private readonly notificacoesService =
    inject(NotificacoesService);

  ngOnInit(): void {
    window.setTimeout(
      () => {
        this.notificacoesService
          .gerarLembretesDemo();
      },

      1200
    );
  }
}