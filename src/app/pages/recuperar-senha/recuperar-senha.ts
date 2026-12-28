import {
  Component,
  inject
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

@Component({
  selector: 'app-recuperar-senha',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './recuperar-senha.html',
  styleUrl: './recuperar-senha.css'
})
export class RecuperarSenha {
  private readonly router =
    inject(Router);

  email = '';

  feedback = '';

  emailEnviado = false;

  enviarInstrucoes(): void {
    this.feedback = '';

    const emailValido =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(this.email.trim());

    if (!emailValido) {
      this.feedback =
        'Digite um e-mail válido.';

      return;
    }

    sessionStorage.setItem(
      'cuidaplv_recovery_email',
      this.email.trim()
    );

    this.emailEnviado = true;
  }

  irParaNovaSenha(): void {
    this.router.navigate([
      '/nova-senha'
    ]);
  }
}