import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLUB, formatearFecha, quedadasProximas } from '../datos/datos';
import { Cabeza } from './cabeza';

@Component({
  selector: 'app-unete',
  imports: [RouterLink, Cabeza],
  template: `
    <app-cabeza titulo="Únete al club" texto="Si tienes un Vespino, quieres restaurar uno o simplemente te gusta, ven a conocernos." moto="img/recortes/vespino-alx.webp" />

    <section class="pagina">
      <!-- Dos maneras de llegar al club, cada una en su tarjeta -->
      <div class="caminos">
        <article class="camino camino-insta">
          <svg class="camino-icono" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" class="camino-punto" /></svg>
          <h2>Escríbenos</h2>
          <p>Mándanos un mensaje por Instagram y te contamos cómo hacerte socio y cuándo es la próxima quedada.</p>
          <a class="boton" [href]="club.instagram" target="_blank" rel="noopener">{{ club.instagramUsuario }}</a>
        </article>
        <article class="camino camino-sede">
          <svg class="camino-icono" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
          <h2>Pásate por la sede</h2>
          <p class="donde-direccion">{{ club.sede.direccion }}<br />{{ club.sede.codigoPostal }} {{ club.sede.zona }}</p>
          <a class="boton boton-claro" [href]="mapa" target="_blank" rel="noopener">Cómo llegar</a>
        </article>
      </div>
      <p class="etiqueta">Falta añadir el horario de la sede y la cuota de socio</p>

      @if (proxima; as q) {
        <a class="unete-proxima" [routerLink]="['/quedadas', q.slug]">
          <strong>{{ q.titulo }}</strong>
          <span>Próxima quedada · {{ formatearFecha(q.fecha) }} · {{ q.lugar }}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
        </a>
      }
    </section>
  `,
})
export class Unete {
  protected readonly club = CLUB;
  protected readonly proxima = quedadasProximas()[0];
  protected readonly formatearFecha = formatearFecha;
  protected readonly mapa = 'https://www.google.com/maps/search/?api=1&query=C.%20Shanti%20And%C3%ADa%2C%2013%2C%2029006%20M%C3%A1laga';
}
