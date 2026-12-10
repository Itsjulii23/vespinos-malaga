import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG, CLUB, RECORTES, fotoDe, recorteDe, quedadasProximas, formatearFecha, partesFecha } from '../datos/datos';
import { Rotador } from './rotador';
import { Cronologia } from './cronologia';
import { TarjetaArticulo } from './tarjeta-articulo';
import { Malaga } from './malaga';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, Rotador, Cronologia, TarjetaArticulo, Malaga],
  template: `
    <div class="campo">
      <div class="campo-fondo" aria-hidden="true">
        @for (m of recortes; track m.src; let i = $index) {
          <img [src]="m.fondo" alt="" [class.visible]="i === activo()" />
        }
      </div>
      <app-malaga class="campo-malaga" />
      <section class="hero">
        <div class="hero-texto">
          <p class="kicker">Club de Vespino · Teatinos, Málaga</p>
          <h1>{{ club.nombre }}</h1>
          <p class="lema">{{ club.lema }}</p>
          <p class="hero-parrafo">{{ club.descripcion[0] }}</p>
          <p class="acciones">
            <a class="boton" routerLink="/unete">Únete al club</a>
            <a class="boton boton-claro" routerLink="/quedadas">Ver quedadas</a>
          </p>
          <dl class="hero-datos">
            @for (d of club.datos; track d.valor) {
              <div><dt>{{ d.valor }}</dt><dd>{{ d.texto }}</dd></div>
            }
          </dl>
        </div>
        <div class="hero-foto">
          <app-rotador (cambia)="activo.set($event)" />
        </div>
      </section>
    </div>

    <div class="cinta" aria-hidden="true">
      <!-- Iconos del Vespino que separan las frases: bujía, llave, casco, rueda y pistón -->
      <svg class="cinta-iconos" width="0" height="0">
        <symbol id="icono-bujia" viewBox="0 0 24 24"><path d="M12 1.5v3M9 4.5h6v4H9zM7.5 8.5h9l-1.2 4H8.7zM10 12.5h4v5h-4zM12 17.5v3.5M15.5 19.5l2-1.5M8.5 19.5l-2-1.5" /></symbol>
        <symbol id="icono-llave" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" /></symbol>
        <symbol id="icono-casco" viewBox="0 0 24 24"><path d="M3 16.5a9 9 0 0 1 18 0v1.5H3zM3 18h18M12 7.5v4.5M14 13.5h7M7 9.5q-1.5 2-1.5 5" /></symbol>
        <symbol id="icono-rueda" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><circle cx="12" cy="12" r="2.2" /><path d="M12 2.5v7.3M12 14.2v7.3M2.5 12h7.3M14.2 12h7.3M5.3 5.3l5.1 5.1M13.6 13.6l5.1 5.1M18.7 5.3l-5.1 5.1M10.4 13.6l-5.1 5.1" /></symbol>
        <symbol id="icono-piston" viewBox="0 0 24 24"><path d="M6.5 2.5h11v8h-11zM6.5 5.5h11M6.5 8h11M10.5 10.5l1.5 7M13.5 10.5l-1.5 7" /><circle cx="12" cy="19.5" r="2.5" /></symbol>
      </svg>
      <div class="cinta-pista">
        @for (vuelta of [1, 2, 3, 4]; track vuelta) {
          @for (p of club.cinta; track p; let i = $index) {
            <span>{{ p }}</span>
            <svg class="cinta-icono"><use [attr.href]="'#icono-' + iconos[i % iconos.length]" /></svg>
          }
        }
      </div>
    </div>

    <section class="bloque">
      <div class="bloque-cab">
        <h2>Qué hacemos</h2>
        <p>Un club de gente que no deja que un Vespino se quede parado.</p>
      </div>
      <ul class="hacemos">
        @for (h of club.queHacemos; track h.titulo; let i = $index) {
          <li>
            @if (fotoDe(h.foto); as f) {
              <img [src]="f.src" alt="" loading="lazy" [width]="f.ancho" [height]="f.alto" />
            }
            <div class="hacemos-texto">
              <span class="hacemos-etiqueta">0{{ i + 1 }} · {{ h.etiqueta }}</span>
              <h3>{{ h.titulo }}</h3>
              <p>{{ h.texto }}</p>
            </div>
          </li>
        }
      </ul>
    </section>

    <section class="restaura">
      <div class="restaura-dentro">
        <div class="restaura-moto" aria-hidden="true">
          @if (recorteDe('img/recortes/vespino-lujo-s.webp'); as f) {
            <img [src]="f.src" alt="" loading="lazy" [width]="f.ancho" [height]="f.alto" />
          }
          <p><span>Chatarra</span><span>Carretera</span></p>
        </div>
        <div class="restaura-texto">
          <h2>Cómo restauramos un Vespino</h2>
          <p class="intro">De la chatarra a la carretera, en cuatro pasos. Baja y mira cómo recupera el color.</p>
          <ol class="pasos">
            @for (p of club.restauracion; track p.titulo) {
              <li><h3>{{ p.titulo }}</h3><p>{{ p.texto }}</p></li>
            }
          </ol>
        </div>
      </div>
    </section>

    <section class="bloque bloque-crono">
      <h2>Así ha cambiado el Vespino</h2>
      <p class="intro">De 1968 a hoy: desliza hacia los lados y sigue al Vespino por la carretera de los años.</p>
      <app-cronologia />
      <p><a class="enlace" routerLink="/galeria">Ver la galería de fotos</a></p>
    </section>

    <!-- La próxima quedada (en Navidad, con su decoración), justo después de la historia del Vespino -->
    @if (proxima; as q) {
      <section class="especial" [class.navidad]="navidad">
        @if (navidad) {
          <div class="nieve" aria-hidden="true"></div>
          <div class="nieve nieve-lenta" aria-hidden="true"></div>
          <svg class="guirnalda" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
            <path class="guirnalda-cable" d="M0 8Q100 48 200 8T400 8T600 8T800 8T1000 8T1200 8" />
            @for (b of bombillas; track b.x) {
              <g class="bombilla" [class]="'bombilla bombilla-' + b.color" [style.animation-delay]="b.retraso">
                <rect [attr.x]="b.x - 3" [attr.y]="b.y - 2" width="6" height="6" rx="1" class="bombilla-casquillo" />
                <ellipse [attr.cx]="b.x" [attr.cy]="b.y + 10" rx="6" ry="9" />
              </g>
            }
          </svg>
        }
        <!-- La próxima quedada como una entrada impresa: talón con la fecha, datos y un sello con los días que faltan -->
        <div class="especial-dentro">
          <h2 class="visually-hidden">Próxima quedada: {{ q.titulo }}</h2>
          <article class="billete">
            <div class="billete-talon">
              @if (navidad) {
                <svg class="gorro" viewBox="0 0 80 70" aria-hidden="true">
                  <path class="gorro-rojo" d="M8 56Q18 12 56 6q16 2 16 26Q62 18 52 24Q42 34 46 56Z" />
                  <rect class="gorro-blanco" x="2" y="49" width="52" height="15" rx="7.5" />
                  <circle class="gorro-blanco" cx="71" cy="33" r="8" />
                </svg>
              }
              <span class="billete-dia">{{ fechaProxima.dia }}</span>
              <span class="billete-mes">{{ fechaProxima.mes }}</span>
              <span class="billete-anio">{{ fechaProxima.anio }}</span>
              <span class="billete-admite">Vale por<br />1 Vespino</span>
            </div>
            <div class="billete-cuerpo">
              <p class="billete-cinta">{{ navidad ? 'Salida solidaria de Navidad' : 'Próxima quedada' }}</p>
              <p class="billete-titulo" aria-hidden="true">{{ q.titulo }}</p>
              <dl class="billete-datos">
                <div><dt>Cuándo</dt><dd>{{ formatearFecha(q.fecha) }}</dd></div>
                <div><dt>Salida</dt><dd>{{ q.lugar }}</dd></div>
                <div><dt>Qué es</dt><dd>{{ q.resumen }}</dd></div>
              </dl>
              @if (q.provisional) {
                <p class="billete-nota">Datos de ejemplo, a falta de confirmar.</p>
              }
              @if (dias > 0) {
                <p class="sello" aria-label="Faltan {{ dias }} días"><span>Faltan</span><strong>{{ dias }}</strong><span>{{ dias === 1 ? 'día' : 'días' }}</span></p>
              }
              <div class="billete-pie">
                <p>{{ navidad ? 'Saca el gorro rojo del armario y arranca el Vespino: cuantos más Papás Noel, mejor.' : 'Trae tu Vespino, que de lo demás nos encargamos entre todos.' }}</p>
                <div class="billete-botones">
                  <a class="billete-boton" [routerLink]="['/quedadas', q.slug]">Ver detalles</a>
                  <a class="billete-boton billete-boton-tinta" routerLink="/unete">Únete al club</a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    } @else {
      <section class="bloque llamada">
        <h2>¿Tienes un Vespino o te gustaría tener uno?</h2>
        <p>Pásate por la sede, charla con nosotros y entérate de la próxima quedada.</p>
        <p class="acciones">
          <a class="boton" routerLink="/unete">Únete al club</a>
          <a class="boton boton-claro" [href]="club.instagram" rel="noopener">Instagram</a>
        </p>
      </section>
    }

    <section class="album">
      <div class="album-dentro">
        <div class="bloque-cab">
          <h2>El álbum del club</h2>
          <p>Vespinos de todas las épocas, en la calle, en el taller y en las quedadas.</p>
        </div>
        <ul class="album-mosaico">
          @for (f of album; track f.src; let i = $index) {
            <li>
              <a routerLink="/galeria" [attr.aria-label]="'Ver en la galería: ' + f.pie">
                <img [src]="f.src" alt="" loading="lazy" [width]="f.ancho" [height]="f.alto" />
                <span class="album-num" aria-hidden="true">Nº {{ i + 1 < 10 ? '0' : '' }}{{ i + 1 }}</span>
                <span class="album-pie" aria-hidden="true">{{ f.pie }}</span>
              </a>
            </li>
          }
        </ul>
        <p class="album-mas"><a class="boton" routerLink="/galeria">Ver toda la galería</a></p>
      </div>
    </section>

    <section class="bloque">
      <h2>Del blog</h2>
      <ul class="articulos">
        @for (a of ultimos; track a.slug) {
          <li class="articulo"><app-tarjeta-articulo [articulo]="a" /></li>
        }
      </ul>
      <p><a class="enlace" routerLink="/blog">Ver todos los artículos</a></p>
    </section>

    <section class="bloque donde">
      <div class="donde-texto">
        <h2>Dónde estamos</h2>
        <p class="donde-direccion">{{ club.sede.direccion }}<br />{{ club.sede.codigoPostal }} {{ club.sede.zona }}</p>
        <p>{{ club.sede.nota }}</p>
        <p class="acciones">
          <a class="boton" href="https://www.google.com/maps/search/?api=1&query=C.%20Shanti%20And%C3%ADa%2C%2013%2C%2029006%20M%C3%A1laga" target="_blank" rel="noopener">Cómo llegar</a>
          <a class="enlace" [href]="club.instagram" rel="noopener">{{ club.instagramUsuario }}</a>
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
export class Inicio {
  protected readonly club = CLUB;
  protected readonly proxima = quedadasProximas()[0];
  /** La Papanoelada, o cualquier quedada de diciembre, sale con decoración de Navidad. */
  protected readonly navidad = !!this.proxima && (this.proxima.slug.includes('papanoel') || this.proxima.fecha.slice(5, 7) === '12');
  protected readonly fechaProxima = partesFecha(this.proxima?.fecha ?? '2000-01-01');
  /** Días que faltan para la próxima quedada. */
  protected readonly dias = this.proxima
    ? Math.ceil((new Date(`${this.proxima.fecha}T12:00:00`).getTime() - Date.now()) / 86_400_000)
    : 0;
  /** Bombillas de la guirnalda: cuelgan del cable, que sube y baja cada 100 unidades. */
  protected readonly bombillas = Array.from({ length: 11 }, (_, i) => {
    const x = 100 + i * 100;
    return { x, y: i % 2 === 0 ? 28 : 8, color: ['morado', 'faro', 'rojo', 'blanca'][i % 4], retraso: `${(i * 0.37) % 1.6}s` };
  });
  protected readonly ultimos = BLOG.slice(0, 3);
  protected readonly fotoDe = fotoDe;
  protected readonly recorteDe = recorteDe;
  protected readonly recortes = RECORTES;
  protected readonly iconos = ['bujia', 'llave', 'casco', 'rueda', 'piston'];
  /** Fotos del álbum de la portada, en el orden en que encajan en el mosaico. */
  protected readonly album = [
    'img/vespinos/vespino-10.webp',
    'img/vespinos/vespino-02.webp',
    'img/vespinos/vespino-09.webp',
    'img/vespinos/vespino-11.webp',
    'img/vespinos/vespino-12.webp',
    'img/vespinos/vespino-07.webp',
  ]
    .map((src) => fotoDe(src))
    .filter((f) => !!f);
  protected readonly activo = signal(0);
  protected readonly formatearFecha = formatearFecha;
}
