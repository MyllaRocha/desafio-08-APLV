import { Component } from '@angular/core';

@Component({
  selector: 'app-rede-privada',
  imports: [],
  templateUrl: './rede-privada.html',
  styleUrl: './rede-privada.css'
})
export class RedePrivada {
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