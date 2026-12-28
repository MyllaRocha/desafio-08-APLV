import {
  Injectable,
  signal
} from '@angular/core';

import { AuthService } from './auth';

export interface Notificacao {
  id: string;
  mensagem: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificacoesService {
  readonly notificacoes =
    signal<Notificacao[]>([]);

  constructor(
    private readonly authService:
      AuthService
  ) {}

  mostrarToast(
    mensagem: string
  ): void {
    const notificacao: Notificacao = {
      id:
        `${Date.now()}-${Math.random()}`,

      mensagem
    };

    this.notificacoes.update(
      lista => [
        ...lista,
        notificacao
      ]
    );

    window.setTimeout(() => {
      this.removerToast(
        notificacao.id
      );
    }, 7000);
  }

  removerToast(
    id: string
  ): void {
    this.notificacoes.update(
      lista =>
        lista.filter(
          notificacao =>
            notificacao.id !== id
        )
    );
  }

  gerarLembretesDemo(): void {
    const sessao =
      this.authService
        .currentSession();

    if (!sessao) {
      return;
    }

    const usuario =
      this.authService
        .getUsers()
        .find(
          item =>
            item.email ===
            sessao.email
        );

    const lembretes: string[] = [];

    if (
      usuario?.idadeCrianca !==
        undefined &&
      usuario.idadeCrianca !== ''
    ) {
      const idade =
        Number(
          usuario.idadeCrianca
        );

      if (
        !Number.isNaN(idade) &&
        idade >= 11 &&
        idade <= 13
      ) {
        lembretes.push(
          '🔔 Lembrete: a criança está próxima dos 12 meses. Consulte o calendário de vacinação e o profissional de saúde.'
        );
      }
    }

    lembretes.push(
      '🔔 Lembrete: fique atento ao calendário da vacina tríplice viral e informe a condição de APLV ao profissional.'
    );

    lembretes.push(
      '💡 Dica: sempre releia o rótulo dos produtos antes de oferecer à criança, mesmo de marcas já conhecidas.'
    );

    lembretes.forEach(
      (
        mensagem,
        indice
      ) => {
        window.setTimeout(
          () => {
            this.mostrarToast(
              mensagem
            );
          },

          indice * 4500
        );
      }
    );
  }
}