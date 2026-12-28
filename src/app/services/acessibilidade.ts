import {
  Injectable,
  signal
} from '@angular/core';

interface PreferenciasAcessibilidade {
  tema?: 'claro' | 'escuro';

  contraste?: 'normal' | 'alto';

  fontStep?: number;
}

@Injectable({
  providedIn: 'root'
})
export class AcessibilidadeService {
  private readonly storageKey =
    'cuidaplv_a11y';

  private readonly fontStepValue = 2;

  private readonly fontMin = -4;

  private readonly fontMax = 12;

  readonly preferencias =
    signal<PreferenciasAcessibilidade>(
      this.carregarPreferencias()
    );

  readonly leituraAtiva =
    signal(false);

  readonly leituraPausada =
    signal(false);

  constructor() {
    this.aplicarPreferencias();
    this.configurarNavegacaoTeclado();
  }

  private carregarPreferencias():
    PreferenciasAcessibilidade {
    try {
      const preferencias =
        localStorage.getItem(
          this.storageKey
        );

      return preferencias
        ? JSON.parse(preferencias)
        : {};
    } catch {
      return {};
    }
  }

  private salvarPreferencias(
    preferencias:
      PreferenciasAcessibilidade
  ): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(preferencias)
    );

    this.preferencias.set(
      preferencias
    );
  }

  aplicarPreferencias(): void {
    const preferencias =
      this.preferencias();

    const root =
      document.documentElement;

    if (
      preferencias.tema ===
      'escuro'
    ) {
      root.setAttribute(
        'data-theme',
        'dark'
      );
    } else {
      root.removeAttribute(
        'data-theme'
      );
    }

    if (
      preferencias.contraste ===
      'alto'
    ) {
      root.setAttribute(
        'data-contrast',
        'alto'
      );
    } else {
      root.removeAttribute(
        'data-contrast'
      );
    }

    root.style.setProperty(
      '--scale-step',
      `${preferencias.fontStep || 0}px`
    );
  }

  toggleTema(): void {
    const preferenciasAtuais =
      this.preferencias();

    const novasPreferencias:
      PreferenciasAcessibilidade = {
        ...preferenciasAtuais,

        tema:
          preferenciasAtuais.tema ===
          'escuro'
            ? 'claro'
            : 'escuro'
      };

    this.salvarPreferencias(
      novasPreferencias
    );

    this.aplicarPreferencias();
  }

  toggleContraste(): void {
    const preferenciasAtuais =
      this.preferencias();

    const novasPreferencias:
      PreferenciasAcessibilidade = {
        ...preferenciasAtuais,

        contraste:
          preferenciasAtuais
            .contraste === 'alto'
            ? 'normal'
            : 'alto'
      };

    this.salvarPreferencias(
      novasPreferencias
    );

    this.aplicarPreferencias();
  }

  ajustarFonte(
    valor: number
  ): void {
    const preferenciasAtuais =
      this.preferencias();

    const tamanhoAtual =
      preferenciasAtuais.fontStep || 0;

    const novoTamanho =
      Math.min(
        this.fontMax,

        Math.max(
          this.fontMin,
          tamanhoAtual + valor
        )
      );

    const novasPreferencias:
      PreferenciasAcessibilidade = {
        ...preferenciasAtuais,

        fontStep: novoTamanho
      };

    this.salvarPreferencias(
      novasPreferencias
    );

    this.aplicarPreferencias();
  }

  diminuirFonte(): void {
    this.ajustarFonte(
      -this.fontStepValue
    );
  }

  aumentarFonte(): void {
    this.ajustarFonte(
      this.fontStepValue
    );
  }

  restaurarFonte(): void {
    const novasPreferencias:
      PreferenciasAcessibilidade = {
        ...this.preferencias(),

        fontStep: 0
      };

    this.salvarPreferencias(
      novasPreferencias
    );

    this.aplicarPreferencias();
  }

  iniciarLeitura(): void {
    if (
      !(
        'speechSynthesis'
        in window
      )
    ) {
      alert(
        'Seu navegador não é compatível com leitura de página em voz alta.'
      );

      return;
    }

    this.pararLeitura();

    const conteudoPrincipal =
      document.getElementById(
        'conteudo-principal'
      ) || document.body;

    const texto =
      conteudoPrincipal.innerText
        .replace(/\s+/g, ' ')
        .trim();

    if (!texto) {
      return;
    }

    const leitura =
      new SpeechSynthesisUtterance(
        texto
      );

    leitura.lang = 'pt-BR';

    leitura.rate = 1;

    leitura.onend = () => {
      this.leituraAtiva.set(false);

      this.leituraPausada.set(false);
    };

    leitura.onerror = () => {
      this.leituraAtiva.set(false);

      this.leituraPausada.set(false);
    };

    window.speechSynthesis.speak(
      leitura
    );

    this.leituraAtiva.set(true);

    this.leituraPausada.set(false);
  }

  pausarOuContinuar(): void {
    if (
      window.speechSynthesis.paused
    ) {
      window.speechSynthesis.resume();

      this.leituraPausada.set(
        false
      );

      return;
    }

    if (
      window.speechSynthesis.speaking
    ) {
      window.speechSynthesis.pause();

      this.leituraPausada.set(
        true
      );
    }
  }

  pararLeitura(): void {
    if (
      'speechSynthesis' in window
    ) {
      window.speechSynthesis.cancel();
    }

    this.leituraAtiva.set(false);

    this.leituraPausada.set(false);
  }

  private configurarNavegacaoTeclado():
    void {
    document.addEventListener(
      'keydown',
      evento => {
        if (evento.key === 'Tab') {
          document.body.classList.add(
            'usando-teclado'
          );
        }
      }
    );

    document.addEventListener(
      'mousedown',
      () => {
        document.body.classList.remove(
          'usando-teclado'
        );
      }
    );
  }
}