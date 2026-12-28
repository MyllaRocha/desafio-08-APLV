import {
  Component,
  inject
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-nova-senha',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './nova-senha.html',
  styleUrl: './nova-senha.css'
})
export class NovaSenha {
  private readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);

  readonly senhaRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

  readonly emailRecuperacao =
    sessionStorage.getItem(
      'cuidaplv_recovery_email'
    );

  novaSenha = '';

  confirmarNovaSenha = '';

  feedback = '';

  modalAberto = false;

  abrirConfirmacao(): void {
    this.feedback = '';

    if (!this.emailRecuperacao) {
      this.feedback =
        'Nenhuma solicitação de recuperação ativa.';

      return;
    }

    if (
      !this.senhaRegex.test(
        this.novaSenha
      )
    ) {
      this.feedback =
        'A senha deve ter pelo menos 8 caracteres, incluindo letras, números e caracteres especiais.';

      return;
    }

    if (
      this.novaSenha !==
      this.confirmarNovaSenha
    ) {
      this.feedback =
        'As senhas não conferem.';

      return;
    }

    this.modalAberto = true;
  }

  cancelarAlteracao(): void {
    this.modalAberto = false;

    this.novaSenha = '';

    this.confirmarNovaSenha = '';
  }

  confirmarAlteracao(): void {
    if (!this.emailRecuperacao) {
      return;
    }

    const resultado =
      this.authService
        .updateUserPassword(
          this.emailRecuperacao,
          this.novaSenha
        );

    if (!resultado.ok) {
      this.modalAberto = false;

      this.feedback =
        resultado.message ||
        'Não foi possível alterar a senha.';

      return;
    }

    sessionStorage.removeItem(
      'cuidaplv_recovery_email'
    );

    this.modalAberto = false;

    alert(
      'Senha alterada com sucesso! Faça login com a nova senha.'
    );

    this.router.navigate([
      '/login'
    ]);
  }
}