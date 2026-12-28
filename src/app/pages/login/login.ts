import {
  Component,
  inject
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);

  private readonly activatedRoute =
    inject(ActivatedRoute);

  email = '';

  senha = '';

  feedback = '';

  emailValido:
    boolean | null = null;

  validarEmail(): void {
    if (!this.email) {
      this.emailValido = null;

      return;
    }

    this.emailValido =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(this.email);
  }

  entrar(): void {
    this.feedback = '';

    this.validarEmail();

    if (!this.emailValido) {
      this.feedback =
        'Digite um e-mail válido.';

      return;
    }

    if (!this.senha) {
      this.feedback =
        'Digite sua senha.';

      return;
    }

    const resultado =
      this.authService.login(
        this.email.trim(),
        this.senha
      );

    if (!resultado.ok) {
      this.feedback =
        resultado.message ||
        'Não foi possível entrar.';

      return;
    }

    const paginaDestino =
      this.activatedRoute
        .snapshot
        .queryParamMap
        .get('redirect');

    if (paginaDestino) {
      this.router.navigateByUrl(
        paginaDestino
      );

      return;
    }

    this.router.navigate(['/']);
  }
}