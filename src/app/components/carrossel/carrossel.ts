import {
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';

@Component({
  selector: 'app-carrossel',
  imports: [],
  templateUrl: './carrossel.html',
  styleUrl: './carrossel.css'
})
export class Carrossel
  implements OnInit, OnDestroy {

  readonly slides = [
    {
      imagem:
        'img/carrossel-um.jpg',

      alt:
        'Pais com o bebê em consulta médica, conversando com a profissional de saúde.',

      legenda:
        'Quem ama, cuida!'
    },
    {
      imagem:
        'img/carrossel-dois.jpg',

      alt:
        'Casal caminhando com o bebê no colo, chegando a uma unidade de saúde.',

      legenda:
        'Quem cuida, protege!'
    },
    {
      imagem:
        'img/carrossel-três.jpg',

      alt:
        'Profissional de saúde aplicando vacina no bebê, no colo da mãe.',

      legenda:
        'Quem protege, vacina!'
    },
    {
      imagem:
        'img/carrossel-quatro.jpg',

      alt:
        'Pais sorrindo, testa a testa, segurando o bebê no colo.',

      legenda:
        'Cuidado e informação caminham juntos.'
    }
  ];

  indiceAtual = 0;

  private intervalo?: number;

  ngOnInit(): void {
    this.iniciarAutoplay();
  }

  ngOnDestroy(): void {
    this.pararAutoplay();
  }

  proximo(): void {
    this.indiceAtual =
      (
        this.indiceAtual + 1
      ) % this.slides.length;

    this.reiniciarAutoplay();
  }

  anterior(): void {
    this.indiceAtual =
      (
        this.indiceAtual -
        1 +
        this.slides.length
      ) % this.slides.length;

    this.reiniciarAutoplay();
  }

  irPara(
    indice: number
  ): void {
    this.indiceAtual = indice;

    this.reiniciarAutoplay();
  }

  iniciarAutoplay(): void {
    this.pararAutoplay();

    this.intervalo =
      window.setInterval(
        () => {
          this.indiceAtual =
            (
              this.indiceAtual + 1
            ) % this.slides.length;
        },

        3000
      );
  }

  pararAutoplay(): void {
    if (
      this.intervalo !== undefined
    ) {
      window.clearInterval(
        this.intervalo
      );

      this.intervalo = undefined;
    }
  }

  reiniciarAutoplay(): void {
    this.iniciarAutoplay();
  }
}