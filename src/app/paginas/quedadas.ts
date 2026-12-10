import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatearFecha, quedadasPasadas, quedadasProximas } from '../datos/datos';
import { Matricula } from './matricula';
import { Cabeza } from './cabeza';

@Component({
  selector: 'app-quedadas',
  imports: [RouterLink, Matricula, Cabeza],
  template: `
    <app-cabeza titulo="Quedadas" texto="Rutas, salidas solidarias y reuniones: arranca el Vespino y vente." moto="img/recortes/vespino-nlx.webp" />
    <section class="pagina">
      @for (g of grupos; track g.titulo) {
        <h2>{{ g.titulo }}</h2>
        @if (g.items.length === 0) {
          <p class="vacio">Todavía no hay ninguna quedada fijada. Síguenos en Instagram para enterarte antes que nadie.</p>
        }
        <ul class="quedadas" [class.quedadas-pasadas]="g.pasadas">
          @for (q of g.items; track q.slug) {
            <!-- Toda la tarjeta lleva a la quedada: foto con la matrícula de la fecha y, debajo, los datos -->
            <li>
              <a class="articulo-enlace quedada-tarjeta" [routerLink]="['/quedadas', q.slug]">
                <div class="articulo-foto quedada-foto">
                  <img [src]="q.foto" alt="" loading="lazy" width="1200" height="900" />
                  <app-matricula [fecha]="q.fecha" />
                  @if (q.provisional) {
                    <span class="articulo-ejemplo">Ejemplo</span>
                  }
                </div>
                <div class="articulo-cuerpo">
                  <h3>{{ q.titulo }}</h3>
                  <p class="meta">{{ q.fechaTexto ?? formatearFecha(q.fecha) }} · {{ q.lugar }}</p>
                  <p>{{ q.resumen }}</p>
                  <span class="articulo-leer">
                    Ver la quedada
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                  </span>
                </div>
              </a>
            </li>
          }
        </ul>
      }
    </section>
  `,
})
export class Quedadas {
  protected readonly grupos = [
    { titulo: 'Próximas', items: quedadasProximas(), pasadas: false },
    { titulo: 'Anteriores', items: quedadasPasadas(), pasadas: true },
  ];
  protected readonly formatearFecha = formatearFecha;
}
