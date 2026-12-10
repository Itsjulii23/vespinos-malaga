import { Component } from '@angular/core';

/**
 * Silueta de Málaga, de izquierda a derecha: los Montes al fondo, Gibralfaro con su muralla bajando hasta la Alcazaba,
 * la Catedral con su única torre (la Manquita), las palmeras del Parque, casas del centro con ventanas encendidas,
 * el Cubo del Pompidou en el puerto, un velero, La Farola y la Malagueta, sobre el mar. Es decorativa.
 */
@Component({
  selector: 'app-malaga',
  template: `
    <svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <!-- Montes de Málaga, al fondo -->
      <path class="malaga-montes" d="M0 150Q90 108 190 124T380 104T560 118T760 92T960 112T1160 96T1440 116V196H0Z" />

      <!-- Haz de luz de La Farola, hacia el mar -->
      <path class="malaga-haz" d="M1318 78L1080 44v70Z" />

      <g class="malaga-silueta">
        <!-- Gibralfaro, el castillo arriba y la Alcazaba más abajo -->
        <path d="M0 196V156Q48 136 96 118Q150 98 204 92Q262 88 306 104Q352 122 396 152L428 196Z" />
        <path d="M168 94V80h8v5h8v-5h8v5h8v-5h8v5h8v-5h8v5h8v-5h8v5h8v-5h8v14Z" />
        <path d="M252 94V64h7v-6h6v6h6v-6h6v6h7v30Z" />
        <path d="M292 122V108h8v5h8v-5h8v5h8v-5h8v5h8v-5h8v17Z" />
        <path d="M330 112V92h6v-5h5v5h6v20Z" />
        <!-- La Catedral: torre sin terminar, nave con cúpulas y la torre terminada -->
        <path d="M452 196V112h34v84Z" />
        <path d="M486 196V146h18v-18h44v18h46v50Z" />
        <path d="M510 128q16-26 32 0Z" />
        <path d="M556 146q10-16 20 0Z" />
        <path d="M594 196V100h44v96Z" />
        <path d="M600 100V76h32v24Z" />
        <path d="M606 76V58h20v18Z" />
        <path d="M606 58q10-18 20 0Z" />
        <path d="M615 40h2v-14h-2Z" />
        <!-- Casas del centro -->
        <path d="M790 196v-38h34v-10h30v16h26v-26h40v18h30v-12h42v52Z" />
        <path d="M842 148l12-10 12 10Z" />
        <!-- Muelle y base del Cubo -->
        <path d="M1004 196v-12h96v12Z" />
        <!-- Velero -->
        <path d="M1118 196q30 6 60 0l-6-8h-48Z" />
        <!-- La Farola -->
        <path d="M1272 196v-20h82v20Z" />
        <path d="M1300 176l6-86h18l6 86Z" />
        <path d="M1296 90h38v-6h-38Z" />
        <path d="M1304 84V68h22v16Z" />
        <path d="M1302 68q13-14 26 0Z" />
        <!-- Malagueta -->
        <path d="M1358 196v-46h28v-14h30v18h24v42Z" />
      </g>

      <!-- Palmeras del Parque -->
      <g class="malaga-palmeras">
        <path d="M704 196q-6-38 4-76" />
        <path d="M708 120q-22-8-38 6M708 120q-16-18-36-16M708 120q2-20 18-28M708 120q20-10 36 0M708 120q18 4 28 20M708 120q-14 6-24 22" />
        <path d="M758 196q-4-30 4-58" />
        <path d="M762 138q-18-6-30 4M762 138q-12-14-28-12M762 138q2-16 14-22M762 138q16-8 28 0M762 138q14 4 22 16" />
      </g>

      <!-- Muralla de la coracha, bajando por la ladera -->
      <path class="malaga-muralla" d="M252 94L296 110L330 112" />

      <!-- Mástil y vela del velero -->
      <path class="malaga-mastil" d="M1150 188V138" />
      <path class="malaga-vela" d="M1153 142l24 42h-24Z" />

      <!-- El Cubo del Pompidou, de colores -->
      <g class="malaga-cubo">
        <path class="malaga-cubo-a" d="M1032 142h42L1032 184Z" />
        <path class="malaga-cubo-b" d="M1074 142v42L1053 163Z" />
        <path class="malaga-cubo-c" d="M1032 184h42L1053 163Z" />
        <path class="malaga-cubo-borde" d="M1032 142h42v42h-42Z" />
      </g>

      <!-- Ventanas encendidas -->
      <g class="malaga-luces">
        <rect x="798" y="168" width="4" height="6" /><rect x="810" y="168" width="4" height="6" /><rect x="832" y="158" width="4" height="6" />
        <rect x="860" y="174" width="4" height="6" /><rect x="888" y="148" width="4" height="6" /><rect x="900" y="160" width="4" height="6" />
        <rect x="928" y="166" width="4" height="6" /><rect x="952" y="156" width="4" height="6" /><rect x="964" y="170" width="4" height="6" />
        <rect x="610" y="112" width="4" height="8" /><rect x="618" y="112" width="4" height="8" /><rect x="466" y="130" width="4" height="8" />
        <rect x="1366" y="160" width="4" height="6" /><rect x="1394" y="146" width="4" height="6" /><rect x="1422" y="166" width="4" height="6" />
        <rect x="1308" y="72" width="14" height="10" class="malaga-farol" />
      </g>

      <!-- El mar, con reflejos -->
      <path class="malaga-mar" d="M0 196H1440V220H0Z" />
      <path class="malaga-reflejo" d="M60 203h70M240 209h110M470 204h60M640 211h90M900 205h70M1060 210h120M1290 204h60M1380 212h40" />
    </svg>
  `,
})
export class Malaga {}
