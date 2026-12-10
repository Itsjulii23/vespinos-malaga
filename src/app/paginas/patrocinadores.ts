import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PATROCINADORES } from '../datos/datos';
import { Cabeza } from './cabeza';

@Component({
  selector: 'app-patrocinadores',
  imports: [RouterLink, Cabeza],
  template: `
    <app-cabeza titulo="Patrocinadores" texto="Gracias a las empresas y comercios que nos ayudan a mantener la sede, las rutas y las restauraciones." moto="img/recortes/vespino-tl.webp" />
    <section class="pagina">
      <p class="etiqueta">Patrocinadores de ejemplo hasta tener los reales</p>
      <!-- Cada patrocinador, en un rótulo esmaltado como los de los talleres de antes -->
      <ul class="logos">
        @for (p of patrocinadores; track p.nombre; let i = $index) {
          <li [class]="'logo-' + colores[i % colores.length]">
            <span class="logo-hueco">{{ p.nombre }}</span>
            <p>{{ p.descripcion }}</p>
          </li>
        }
      </ul>
    </section>

    <section class="bloque banda">
      <h2>¿Quieres patrocinar al club?</h2>
      <p class="banda-texto">Escríbenos por Instagram o pásate por la sede y lo hablamos.</p>
      <p><a class="boton" routerLink="/unete">Cómo contactar</a></p>
    </section>
  `,
})
export class Patrocinadores {
  protected readonly patrocinadores = PATROCINADORES;
  protected readonly colores = ['verde', 'morado', 'faro', 'tinta'];
}
