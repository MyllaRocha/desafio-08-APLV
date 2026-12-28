import {
  Component,
  inject
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  AuthService,
  Usuario
} from '../../services/auth';

@Component({
  selector: 'app-cadastro',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {
  private readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);

  readonly emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  readonly senhaRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

  tipoPessoa:
    'pf' | 'pj' = 'pf';

  nomeCompleto = '';

  telefone = '';

  emailPF = '';

  idadeCrianca:
    string | number = '';

  nomeEmpresa = '';

  cnpj = '';

  telefoneEmpresa = '';

  emailPJ = '';

  profissionalSaude = '';

  especialidade = '';

  crm = '';

  telefoneProfissional = '';

  emailProfissional = '';

  senha = '';

  confirmarSenha = '';

  lgpdAceito = false;

  feedback = '';

  sucesso = false;

  formularioEnviado = false;

  selecionarTipo(
    tipo: 'pf' | 'pj'
  ): void {
    this.tipoPessoa = tipo;

    this.feedback = '';

    this.formularioEnviado = false;
  }

  emailPFValido(): boolean {
    return this.emailRegex.test(
      this.emailPF.trim()
    );
  }

  emailPJValido(): boolean {
    return this.emailRegex.test(
      this.emailPJ.trim()
    );
  }

  emailProfissionalValido():
    boolean {
    return this.emailRegex.test(
      this.emailProfissional.trim()
    );
  }

  senhaValida(): boolean {
    return this.senhaRegex.test(
      this.senha
    );
  }

  senhasIguais(): boolean {
    return (
      this.confirmarSenha.length > 0 &&
      this.senha ===
        this.confirmarSenha
    );
  }

  nivelSenha():
    'fraca' |
    'media' |
    'forte' |
    '' {
    if (!this.senha) {
      return '';
    }

    if (this.senhaValida()) {
      return 'forte';
    }

    if (this.senha.length >= 6) {
      return 'media';
    }

    return 'fraca';
  }

  cadastrar(): void {
    this.formularioEnviado = true;

    this.feedback = '';

    this.sucesso = false;

    if (
      !this.camposAtivosValidos()
    ) {
      this.feedback =
        'Preencha corretamente todos os campos obrigatórios.';

      return;
    }

    if (!this.senhaValida()) {
      this.feedback =
        'A senha deve ter pelo menos 8 caracteres, incluindo letras, números e caracteres especiais.';

      return;
    }

    if (!this.senhasIguais()) {
      this.feedback =
        'As senhas não conferem.';

      return;
    }

    if (!this.lgpdAceito) {
      this.feedback =
        'Você precisa aceitar o Termo de Privacidade e uso de dados.';

      return;
    }

    const usuario:
      Usuario =
      this.tipoPessoa === 'pf'
        ? {
            tipo: 'pf',

            nome:
              this.nomeCompleto.trim(),

            telefone:
              this.telefone.trim(),

            email:
              this.emailPF.trim(),

            idadeCrianca:
              String(
                this.idadeCrianca
              ),

            senha:
              this.senha
          }
        : {
            tipo: 'pj',

            empresa:
              this.nomeEmpresa.trim(),

            cnpj:
              this.cnpj.trim(),

            telefone:
              this.telefoneEmpresa.trim(),

            email:
              this.emailPJ.trim(),

            profissionalSaude:
              this.profissionalSaude
                .trim(),

            especialidade:
              this.especialidade
                .trim(),

            crm:
              this.crm.trim(),

            telefoneProfissional:
              this.telefoneProfissional
                .trim(),

            emailProfissional:
              this.emailProfissional
                .trim(),

            senha:
              this.senha
          };

    const resultado =
      this.authService
        .registerUser(usuario);

    if (!resultado.ok) {
      this.feedback =
        resultado.message ||
        'Não foi possível realizar o cadastro.';

      return;
    }

    this.sucesso = true;

    this.feedback =
      'Cadastro realizado com sucesso! Redirecionando para o login…';

    window.setTimeout(
      () => {
        this.router.navigate([
          '/login'
        ]);
      },

      1600
    );
  }

  private camposAtivosValidos():
    boolean {
    if (
      this.tipoPessoa === 'pf'
    ) {
      return Boolean(
        this.nomeCompleto.trim() &&
        this.telefone.trim() &&
        this.emailPFValido() &&
        this.idadeCrianca !== ''
      );
    }

    return Boolean(
      this.nomeEmpresa.trim() &&
      this.cnpj.trim() &&
      this.telefoneEmpresa.trim() &&
      this.emailPJValido() &&
      this.profissionalSaude.trim() &&
      this.especialidade.trim() &&
      this.crm.trim() &&
      this.telefoneProfissional
        .trim() &&
      this.emailProfissionalValido()
    );
  }
}