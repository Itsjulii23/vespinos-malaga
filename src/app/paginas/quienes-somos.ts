import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLUB, fotoDe } from '../datos/datos';
import { Cabeza } from './cabeza';

@Component({
  selector: 'app-quienes-somos',
  imports: [RouterLink, Cabeza],
  template: `
    <app-cabeza titulo="Quiénes somos" [texto]="club.lema" moto="img/recortes/vespino-lujo-s.webp" />

    <section class="pagina">
      <div class="dos quienes">
        <div class="texto">
          @for (p of club.descripcion; track p) {
            <p>{{ p }}</p>
          }
          <p class="acciones">
            <a class="boton" routerLink="/unete">Hazte socio</a>
            <a class="enlace" routerLink="/quedadas">Ver las quedadas</a>
          </p>
        </div>
        <!-- Dos fotos como copias impresas, una encima de otra y algo giradas -->
        <div class="copias">
          @for (f of fotos; track f.src) {
            <figure class="copia">
              <img [src]="f.src" [alt]="f.pie" loading="lazy" [width]="f.ancho" [height]="f.alto" />
              <figcaption>{{ f.pie }}</figcaption>
            </figure>
          }
        </div>
      </div>
    </section>

    <section class="bloque bloque-fino">
      <dl class="cifras">
        @for (d of club.datos; track d.valor) {
          <div>
            <dt>{{ d.valor }}</dt>
            <dd>{{ d.texto }}</dd>
          </div>
        }
      </dl>
    </section>

    <section class="bloque">
      <div class="bloque-cab">
        <h2>Qué hacemos</h2>
        <p>Taller, carretera y sede: así se reparte la semana del club.</p>
      </div>
      <ul class="hacemos">
        @for (h of club.queHacemos; track h.titulo) {
          <li>
            @if (fotoDe(h.foto); as f) {
              <img [src]="f.src" alt="" loading="lazy" [width]="f.ancho" [height]="f.alto" />
            }
            <div class="hacemos-texto">
              <span class="hacemos-etiqueta">{{ h.etiqueta }}</span>
              <h3>{{ h.titulo }}</h3>
              <p>{{ h.texto }}</p>
            </div>
          </li>
        }
      </ul>
    </section>

    <section class="bloque donde">
      <div class="donde-texto">
        <h2>La sede</h2>
        <p class="donde-direccion">{{ club.sede.direccion }}<br />{{ club.sede.codigoPostal }} {{ club.sede.zona }}</p>
        <p>{{ club.sede.nota }}</p>
        <p class="acciones">
          <a class="boton" [href]="mapa" target="_blank" rel="noopener">Cómo llegar</a>
        </p>
      </div>
      <div class="donde-mapa">
        <iframe
          title="Mapa de la sede de Vespinos de Málaga, calle Shanti Andía 13, Teatinos"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3198.4853758766053!2d-4.464982825123344!3d36.710902572272154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd72f743190e8499%3A0x1479a84168fb9040!2sC.%20Shanti%20And%C3%ADa%2C%2013%2C%20local%202%2C%20Teatinos-Universidad%2C%2029006%20M%C3%A1laga!5e0!3m2!1ses!2ses!4v1795636522985!5m2!1ses!2ses"
          loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </section>
  `,
})
export class QuienesSomos {
  protected readonly club = CLUB;
  protected readonly fotoDe = fotoDe;
  protected readonly fotos = ['img/vespinos/vespino-04.webp', 'img/vespinos/vespino-02.webp'].map((s) => fotoDe(s)!).filter(Boolean);
  protected readonly mapa = 'https://www.google.com/maps/search/?api=1&query=C.%20Shanti%20And%C3%ADa%2C%2013%2C%2029006%20M%C3%A1laga';
}
