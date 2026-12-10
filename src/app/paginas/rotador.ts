import { Component, DestroyRef, effect, inject, output, signal } from '@angular/core';
import { RECORTES } from '../datos/datos';

/**
 * Carrusel circular: cada Vespino, sin fondo, sube desde abajo por un círculo, se queda delante del sol y se va por el otro lado.
 * Sin mandos ni textos: solo las motos, que cambian solas. Al pasar el ratón por encima se para.
 */
@Component({
  selector: 'app-rotador',
  template: `
    <div class="rotador" role="img" aria-label="Vespinos de varias épocas" [style.--paso]="360 / motos.length + 'deg'"
         (mouseenter)="pausa.set(true)" (mouseleave)="pausa.set(false)">
      <div class="rotador-escena">
        @for (f of motos; track f.src; let i = $index) {
          <figure [style.--o]="posicion(i)" [class.al-frente]="i === actual()" [class.lejos]="posicion(i) >= 2 || posicion(i) <= -2" aria-hidden="true">
            <img [src]="f.src" alt="" [width]="f.ancho" [height]="f.alto" [attr.loading]="i === 0 ? null : 'lazy'" />
          </figure>
        }
      </div>
    </div>
  `,
})
export class Rotador {
  protected readonly motos = RECORTES;
  /** Vueltas acumuladas, para que al pasar de la última a la primera no vuelva hacia atrás. */
  protected readonly giro = signal(0);
  protected readonly pausa = signal(false);
  /** Avisa de qué Vespino está delante, para que la portada cambie el fondo a juego. */
  readonly cambia = output<number>();

  constructor() {
    effect(() => this.cambia.emit(this.actual()));
    // Cambia de Vespino cada 4,5 s (con movimiento reducido, más despacio y sin viaje: solo se sustituye).
    const reducido = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reloj = setInterval(() => {
      if (!this.pausa() && !document.hidden) this.giro.update((g) => g + 1);
    }, reducido ? 7000 : 4500);
    inject(DestroyRef).onDestroy(() => clearInterval(reloj));
  }

  protected actual() {
    const n = this.motos.length;
    return ((this.giro() % n) + n) % n;
  }

  /** Sitio de cada moto en el círculo: 0 es el centro, -1 la que espera abajo y +1 la que ya se va. */
  protected posicion(i: number) {
    const n = this.motos.length;
    let o = (this.actual() - i) % n;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  }
}
