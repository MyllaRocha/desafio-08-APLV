import {
  Component,
  HostListener,
  inject
} from '@angular/core';

import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { AuthService } from '../../services/auth';

import { MenuAcessibilidade } from '../menu-acessibilidade/menu-acessibilidade';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MenuAcessibilidade
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly authService =
    inject(AuthService);

  private readonly router =
    inject(Router);

  menuAberto = false;

  alternarMenu(): void {
    this.menuAberto =
      !this.menuAberto;

    document.body.style.overflow =
      this.menuAberto
        ? 'hidden'
        : '';
  }

  fecharMenu(): void {
    this.menuAberto = false;

    document.body.style.overflow = '';
  }

  logout(): void {
    this.authService.logout();

    this.fecharMenu();

    this.router.navigate([
      '/login'
    ]);
  }

  @HostListener('window:resize')
  verificarTamanhoTela(): void {
    if (
      window.innerWidth > 1180 &&
      this.menuAberto
    ) {
      this.fecharMenu();
    }
  }
}