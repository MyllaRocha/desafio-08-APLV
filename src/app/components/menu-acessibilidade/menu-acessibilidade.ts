import {
  Component,
  ElementRef,
  HostListener,
  inject
} from '@angular/core';

import { AcessibilidadeService } from '../../services/acessibilidade';

@Component({
  selector: 'app-menu-acessibilidade',
  imports: [],
  templateUrl: './menu-acessibilidade.html',
  styleUrl: './menu-acessibilidade.css'
})
export class MenuAcessibilidade {
  readonly acessibilidade =
    inject(AcessibilidadeService);

  private readonly elementRef =
    inject(ElementRef);

  menuAberto = false;

  alternarMenu(): void {
    this.menuAberto =
      !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  @HostListener(
    'document:click',
    ['$event']
  )
  fecharAoClicarFora(
    event: MouseEvent
  ): void {
    const elementoClicado =
      event.target as Node;

    const cliqueFoiDentro =
      this.elementRef
        .nativeElement
        .contains(elementoClicado);

    if (!cliqueFoiDentro) {
      this.fecharMenu();
    }
  }
}