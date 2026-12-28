import { Component } from '@angular/core';

@Component({
  selector: 'app-especialidades',
  imports: [],
  templateUrl: './especialidades.html',
  styleUrl: './especialidades.css'
})
export class Especialidades {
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