import { Component } from '@angular/core';

@Component({
  selector: 'app-rede-publica',
  imports: [],
  templateUrl: './rede-publica.html',
  styleUrl: './rede-publica.css'
})
export class RedePublica {
  abrirMapa(
    endereco: string
  ): void {
    const consulta =
      encodeURIComponent(endereco);

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${consulta}`,
      '_blank',
      'noopener,noreferrer'
    );
  }
}