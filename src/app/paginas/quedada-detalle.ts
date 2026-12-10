import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLUB, QUEDADAS, formatearFecha } from '../datos/datos';
import { Matricula } from './matricula';

@Component({
  selector: 'app-quedada-detalle',
  imports: [RouterLink, Matricula],
  template: `
    @if (q(); as q) {
      <!-- Portada de la quedada: la foto a sangre con el título encima y la matrícula con la fecha -->
      <header class="ficha-portada">
        <img [src]="q.foto" [alt]="'Foto de ejemplo: ' + q.titulo" width="1200" height="900" />
        <div class="ficha-portada-texto">
          <p><a class="volver" routerLink="/quedadas">Todas las quedadas</a></p>
          <app-matricula [fecha]="q.fecha" />
          <h1>{{ q.titulo }}</h1>
          @if (q.provisional) {
            <p class="etiqueta">Texto y fecha de ejemplo</p>
          }
        </div>
      </header>
      <section class="pagina ficha">
        <div class="texto ficha-texto">
          @for (p of q.texto; track p) {
            <p>{{ p }}</p>
          }
        </div>
        <aside class="ficha-datos">
          <dl>
            <div><dt>Cuándo</dt><dd>{{ q.fechaTexto ?? formatearFecha(q.fecha) }}</dd></div>
            <div><dt>Salida</dt><dd>{{ q.lugar }}</dd></div>
            <div><dt>Qué es</dt><dd>{{ q.resumen }}</dd></div>
          </dl>
          <a class="boton" [href]="club.instagram" target="_blank" rel="noopener">Pregunta por Instagram</a>
        </aside>
      </section>
    } @else {
      <section class="pagina">
        <h1>No encontramos esa quedada</h1>
        <p>Puede que el enlace esté mal. Mira la <a class="enlace" routerLink="/quedadas">lista de quedadas</a>.</p>
      </section>
    }
  `,
})
export class QuedadaDetalle {
  readonly slug = input.required<string>();
  protected readonly q = computed(() => QUEDADAS.find((x) => x.slug === this.slug()));
  protected readonly club = CLUB;
  protected readonly formatearFecha = formatearFecha;
}
