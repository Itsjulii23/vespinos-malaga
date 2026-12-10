import { Component, computed, input } from '@angular/core';
import { recorteDe } from '../datos/datos';

/**
 * Cabecera de las páginas internas: título y una frase a un lado y, al otro, un Vespino recortado
 * delante del sol a rayas de la portada. Así cada página empieza con la misma vida que la portada.
 */
@Component({
  selector: 'app-cabeza',
  template: `
    <header class="cabeza cabeza-viva">
      <div class="cabeza-texto">
        <h1>{{ titulo() }}</h1>
        @if (texto()) {
          <p>{{ texto() }}</p>
        }
      </div>
      @if (foto(); as f) {
        <div class="cabeza-moto" aria-hidden="true">
          <img [src]="f.src" alt="" [width]="f.ancho" [height]="f.alto" />
        </div>
      }
    </header>
  `,
})
export class Cabeza {
  readonly titulo = input.required<string>();
  readonly texto = input<string>();
  /** Vespino recortado de recortes.json que sale en la cabecera. */
  readonly moto = input('img/recortes/vespino-tl.webp');
  protected readonly foto = computed(() => recorteDe(this.moto()));
}
