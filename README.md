# Vespinos de Málaga

Web: **https://itsjulii23.github.io/vespinos-malaga/**

Web del club Vespinos de Málaga, un grupo de aficionados que rescata Vespinos de la chatarra, los restaura y los vuelve a sacar a la carretera. Desde octubre de 2025 el club tiene sede propia en Teatinos, y entre todos los socios reúnen unos 150 Vespinos.

La web sirve para saber cuándo es la próxima quedada, ver los Vespinos del club, leer lo que van contando y apuntarse. Casi todas las visitas llegan desde el móvil, a través de Instagram, así que cada pantalla se diseña primero para el móvil.

## Qué hay en la web

- **Portada.** Un carrusel de Vespinos que giran delante de un sol retro, con la silueta de Málaga al pie. Debajo vienen lo que hace el club, cómo se restaura un Vespino, su historia de 1968 a hoy, la próxima quedada presentada como una entrada impresa, un álbum de fotos, los últimos artículos y el mapa de la sede.
- **Quiénes somos.** La historia del club, sus cifras, lo que hace y la sede con su mapa.
- **Quedadas.** Las próximas y las anteriores, cada una con su página, su foto y sus datos. Una quedada pasa sola de "próxima" a "anterior" cuando llega su fecha.
- **Blog.** Artículos agrupados por meses, con filtro por mes y sugerencias para seguir leyendo.
- **Galería.** Mosaico de fotos con visor a pantalla completa y los créditos de cada foto.
- **Patrocinadores** y **Únete**, con las formas de contactar con el club.

## El estilo

Moderna por dentro y retro por fuera, como los Vespinos de los 60 y 70. Usa los colores del club (verde y morado) y tipografía de rótulo antiguo: Shrikhand para los titulares, Alfa Slab One para números y placas, y Zilla Slab para el texto. Los botones imitan rótulos esmaltados y las páginas interiores repiten el sol a rayas y los Vespinos recortados de la portada.

Las reglas de diseño están en [DESIGN.md](DESIGN.md) y el propósito de la web en [PRODUCT.md](PRODUCT.md).

## Cómo está hecha

- **Angular 22**, sin servidor ni base de datos. Cada página es un componente independiente.
- **El contenido va aparte del código.** Textos, quedadas, artículos y fotos viven en archivos JSON, así que alguien del club puede actualizar la web sin programar.
- **Un sistema de diseño único.** Colores, fuentes, radios, bordes y sombras se definen una sola vez como variables CSS: si cambias un valor, cambia en toda la web.
- **Primero el móvil.** Todas las secciones mantienen los mismos márgenes laterales y se adaptan a tablet y ordenador.
- **Accesibilidad:**
  - se puede navegar con el teclado y el foco se ve siempre;
  - hay un enlace para saltar al contenido;
  - las imágenes llevan texto alternativo;
  - el contraste es suficiente;
  - las animaciones se apagan para quien tiene activado "reducir movimiento" en su sistema.
- **Rendimiento:**
  - las fuentes se instalan en el proyecto en vez de cargarse desde Google;
  - las fotos indican su tamaño para que la página no dé saltos mientras cargan y se cargan solo cuando van a verse;
  - los efectos al hacer scroll están hechos con CSS, sin librerías de animación.
- **Tests.** Comprueban que los datos de contenido son válidos y que la web solo usa las tres fuentes del estilo.
- **Publicación automática.** Cada cambio en `main` pasa los tests y, si todo va bien, se publica en GitHub Pages. Si algo falla, sigue en línea la versión anterior.

El modelado 3D del Vespino es un proyecto aparte: [Itsjulii23/vespino](https://github.com/Itsjulii23/vespino).

## Ponerla en marcha

Hace falta [Node.js](https://nodejs.org) con npm.

```
npm install                  # solo la primera vez
npm start                    # servidor local en http://localhost:4200
npm test -- --watch=false    # pasa los tests
npm run build                # compila la web en dist/
```

## Cambiar el contenido

Todo el contenido está en `src/app/datos/`:

| Archivo | Qué contiene |
|---|---|
| `club.json` | Nombre, lema, descripción, sede, Instagram y cifras del club |
| `quedadas.json` | Las quedadas |
| `blog.json` | Los artículos |
| `galeria.json` | Las fotos, con su tamaño, pie y créditos |
| `historia.json` | Los años de la historia del Vespino |
| `recortes.json` | Los Vespinos sin fondo del carrusel |
| `patrocinadores.json` | Los patrocinadores |

Para añadir una quedada o un artículo, copia una entrada del archivo, pégala debajo separada con una coma y cambia los datos. Las fechas van como `año-mes-día`, y el `slug` es el final de la dirección de la página, en minúsculas y con guiones. Las fotos nuevas se guardan en `public/img/` y se dan de alta en `galeria.json` con su ancho y alto reales.

Si falta o sobra una coma, la web no compila y el error dice en qué línea está.

## Contenido de ejemplo

Hasta que lleguen los materiales del club, la web usa contenido de relleno marcado como "ejemplo". Las fotos son de Vespinos reales con licencia libre, de Wikimedia Commons, y la galería muestra sus créditos. Los datos reales del club (la sede, los unos 150 Vespinos y la inauguración de octubre de 2025) salen de la prensa local y del Ayuntamiento de Málaga.

Faltan todavía el logo oficial en la cabecera, las fotos del club, las fechas reales de las quedadas, los patrocinadores, el horario de la sede y la cuota de socio.

## Estructura

```
src/
  app/
    paginas/     una página o pieza por archivo
    datos/       el contenido en JSON y el código que lo lee
    app.html     cabecera, menú y pie
  styles.css     sistema de diseño y estilos
public/img/      fotos, recortes y logo
```

## El club

Instagram: [@vespinos_de_malaga](https://www.instagram.com/vespinos_de_malaga/)
Sede: calle Shanti Andía, 13, local 2, 29006 Málaga
