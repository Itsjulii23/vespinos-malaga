import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG, fotoDe, formatearFecha, partesFecha } from '../datos/datos';
import { TarjetaArticulo } from './tarjeta-articulo';

@Component({
  selector: 'app-blog-detalle',
  imports: [RouterLink, TarjetaArticulo],
  template: `
    @if (a(); as a) {
      <!-- Portada del artículo: la foto a sangre con el título encima y la fecha en una placa -->
      <header class="ficha-portada">
        @if (fotoDe(a.foto); as f) {
          <img [src]="f.src" [alt]="f.pie" [width]="f.ancho" [height]="f.alto" />
        }
        <div class="ficha-portada-texto">
          <p><a class="volver" routerLink="/blog">Todos los artículos</a></p>
          <p class="ficha-fecha"><b>{{ fecha().dia }}</b> {{ a.fechaTexto ?? fecha().mes + ' ' + fecha().anio }}</p>
          <h1>{{ a.titulo }}</h1>
          @if (a.provisional) {
            <p class="etiqueta">Artículo de ejemplo</p>
          }
        </div>
      </header>
      <article class="pagina articulo-texto">
        <p class="articulo-entradilla">{{ a.resumen }}</p>
        @for (p of a.texto; track p) {
          <p>{{ p }}</p>
        }
      </article>
      @if (otros().length) {
        <section class="bloque">
          <h2>Sigue leyendo</h2>
          <ul class="articulos">
            @for (o of otros(); track o.slug) {
              <li class="articulo"><app-tarjeta-articulo [articulo]="o" /></li>
            }
          </ul>
        </section>
      }
    } @else {
      <section class="pagina">
        <h1>No encontramos ese artículo</h1>
        <p>Puede que el enlace esté mal. Mira la <a class="enlace" routerLink="/blog">lista de artículos</a>.</p>
      </section>
    }
  `,
})
export class BlogDetalle {
  readonly slug = input.required<string>();
  protected readonly a = computed(() => BLOG.find((x) => x.slug === this.slug()));
  protected readonly fecha = computed(() => partesFecha(this.a()?.fecha ?? '2000-01-01'));
  /** Hasta tres artículos más para seguir leyendo, sin repetir el actual. */
  protected readonly otros = computed(() => BLOG.filter((x) => x.slug !== this.slug()).slice(0, 3));
  protected readonly fotoDe = fotoDe;
  protected readonly formatearFecha = formatearFecha;
}
