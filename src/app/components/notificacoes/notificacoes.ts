import {
  Component,
  inject
} from '@angular/core';

import { NotificacoesService } from '../../services/notificacoes';

@Component({
  selector: 'app-notificacoes',
  imports: [],
  templateUrl: './notificacoes.html',
  styleUrl: './notificacoes.css'
})
export class Notificacoes {
  readonly notificacoesService =
    inject(NotificacoesService);
}