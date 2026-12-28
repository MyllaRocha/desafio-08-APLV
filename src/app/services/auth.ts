import {
  Injectable,
  signal
} from '@angular/core';

export interface Usuario {
  tipo: 'pf' | 'pj';

  nome?: string;
  empresa?: string;

  telefone?: string;
  email: string;
  idadeCrianca?: string;

  cnpj?: string;
  profissionalSaude?: string;
  especialidade?: string;
  crm?: string;
  telefoneProfissional?: string;
  emailProfissional?: string;

  senha: string;
}

export interface Sessao {
  email: string;
  nome: string;
  tipo: 'pf' | 'pj';
}

export interface ResultadoAuth {
  ok: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly usersKey =
    'cuidaplv_users';

  private readonly sessionKey =
    'cuidaplv_session';

  readonly sessao = signal<Sessao | null>(
    this.currentSession()
  );

  getUsers(): Usuario[] {
    try {
      const users =
        localStorage.getItem(
          this.usersKey
        );

      return users
        ? JSON.parse(users)
        : [];
    } catch {
      return [];
    }
  }

  saveUsers(users: Usuario[]): void {
    localStorage.setItem(
      this.usersKey,
      JSON.stringify(users)
    );
  }

  findUserByEmail(
    email: string
  ): Usuario | undefined {
    return this.getUsers().find(
      usuario =>
        usuario.email.toLowerCase() ===
        email.toLowerCase()
    );
  }

  registerUser(
    userData: Usuario
  ): ResultadoAuth {
    const users = this.getUsers();

    if (
      this.findUserByEmail(
        userData.email
      )
    ) {
      return {
        ok: false,
        message:
          'Já existe uma conta com esse e-mail.'
      };
    }

    users.push(userData);

    this.saveUsers(users);

    return {
      ok: true
    };
  }

  updateUserPassword(
    email: string,
    novaSenha: string
  ): ResultadoAuth {
    const users = this.getUsers();

    const index = users.findIndex(
      usuario =>
        usuario.email.toLowerCase() ===
        email.toLowerCase()
    );

    if (index === -1) {
      return {
        ok: false,
        message:
          'Não encontramos uma conta com esse e-mail.'
      };
    }

    users[index].senha = novaSenha;

    this.saveUsers(users);

    return {
      ok: true
    };
  }

  login(
    email: string,
    senha: string
  ): ResultadoAuth {
    const usuario =
      this.findUserByEmail(email);

    if (
      !usuario ||
      usuario.senha !== senha
    ) {
      return {
        ok: false,
        message:
          'E-mail ou senha inválidos.'
      };
    }

    const sessao: Sessao = {
      email: usuario.email,

      nome:
        usuario.nome ||
        usuario.empresa ||
        'Usuário',

      tipo: usuario.tipo
    };

    sessionStorage.setItem(
      this.sessionKey,
      JSON.stringify(sessao)
    );

    this.sessao.set(sessao);

    return {
      ok: true
    };
  }

  logout(): void {
    sessionStorage.removeItem(
      this.sessionKey
    );

    this.sessao.set(null);
  }

  isAuthenticated(): boolean {
    return this.sessao() !== null;
  }

  currentSession(): Sessao | null {
    try {
      const session =
        sessionStorage.getItem(
          this.sessionKey
        );

      return session
        ? JSON.parse(session)
        : null;
    } catch {
      return null;
    }
  }
}