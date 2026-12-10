# Vespinos de Málaga

Web: **https://itsjulii23.github.io/vespinos-malaga/**

Esta es la web de Vespinos de Málaga, un club de aficionados que compra Vespinos viejos destinados a la chatarra, los restaura a fondo y los vuelve a sacar a la carretera. Desde octubre de 2025 tienen sede propia en Teatinos, y entre todos los socios juntan unos 150 Vespinos.

La web sirve para cuatro cosas: saber cuándo es la próxima quedada, ver los Vespinos del club, leer lo que van contando y apuntarse. Casi todo el mundo llega desde el móvil, a través de un enlace en Instagram, así que cada pantalla se diseña primero para el móvil y luego se amplía. En el móvil todas las secciones, portada incluida, dejan el mismo margen a los lados.

Está hecha con Angular 22 y no tiene servidor ni base de datos. Todo el contenido está en archivos JSON dentro del proyecto. El modelado 3D del Vespino es un proyecto aparte, en [Itsjulii23/vespino](https://github.com/Itsjulii23/vespino).

## Qué hay en la web

La portada es la página más trabajada. Al entrar, los Vespinos (recortados, sin fondo) suben por un arco desde el borde de abajo, se paran delante de un sol retro a rayas y bajan por el otro lado. Cambian solos cada 4,5 segundos y se detienen si pasas el ratón por encima. No hay barritas ni flechas, y solo se ve el Vespino de delante: los demás se desvanecen mientras dan la vuelta, así que ninguno asoma cortado. En el móvil la escena es más baja y la moto más grande, sin hueco vacío encima. No llevan texto para que la moto sea lo que se mire; los créditos de esas fotos están en la galería. Detrás hay una foto difuminada del Vespino que está delante, la palabra VESPINO en letras gigantes de contorno y, al pie, la silueta de Málaga de noche: los Montes, Gibralfaro y la Alcazaba, la Catedral, las palmeras del Parque, el Cubo del Pompidou, un velero, La Farola y la Malagueta. La silueta está dibujada a mano en `src/app/paginas/malaga.ts`.

Bajando por la portada aparecen, en este orden:

- Una cinta en movimiento con frases del club, separadas por iconos del Vespino (bujía, llave, casco, rueda y pistón). Las frases están en `club.json`, en `cinta`.
- "Qué hacemos", con tres fotos grandes: el taller, la carretera y la sede.
- "Cómo restauramos", una banda oscura en la que el Vespino pasa de chatarra gris a color mientras bajas por los cuatro pasos. En el móvil, donde la moto no se queda fija, se colorea al pasar por la pantalla y ya está a color a media altura.
- La historia del Vespino de 1968 a hoy, en una fila de tarjetas que se desliza de lado mientras un Vespino avanza por una carretera. En el ordenador también se puede arrastrar con el ratón. Todas las tarjetas tienen la misma forma: arriba una imagen de tamaño fijo con el año en una placa y debajo el título y el texto. Los años que aún no tienen foto muestran el año en grande sobre el sol a rayas, con una etiqueta de "Foto pendiente"; se rellena poniendo una `foto` de la galería en ese año de `historia.json`. Aunque el dedo empiece encima de las tarjetas, al deslizar en vertical la página baja con normalidad.
- La próxima quedada, presentada como una entrada impresa: un talón con la fecha, los datos de cuándo, dónde y qué es, un sello con los días que faltan y los botones para ver los detalles o unirse. Si es la Papanoelada o cae en diciembre, la entrada sale en rojo, con gorro de Papá Noel, guirnalda de luces y nieve. Si no hay ninguna quedada a la vista, en su lugar sale una invitación a unirse.
- "El álbum del club", un mosaico de fotos de distintos tamaños. Al pasar el ratón la foto se acerca y aparece su pie en una placa, y cada foto lleva a la galería.
- Los tres últimos artículos del blog.
- "Dónde estamos", con la dirección, un botón de "Cómo llegar" y el mapa de Google de la sede.

El resto de páginas son más sencillas. "Quiénes somos" cuenta la historia del club, la sede y las cifras. "Quedadas" tiene el listado y una página para cada una; las que aún no han pasado se marcan como próximas solas, según la fecha. El blog agrupa los artículos por meses, con un filtro por mes. La galería es un mosaico de fotos con visor a pantalla completa y los créditos de cada foto. Completan la web "Patrocinadores" y "Únete".

La cabecera se queda fija arriba al hacer scroll y lleva debajo una barra fina que marca cuánto llevas leído. En el móvil y la tablet el menú se pliega tras un botón "Menú" y se cierra al elegir una página o al pulsar Escape. Al bajar por la portada hay más efectos, todos hechos con CSS: las fotos se mueven a otra velocidad, las del álbum se destapan, las tarjetas de la historia se enderezan, la entrada de la quedada cae y le estampan el sello, y el mapa entra de lado. Al cambiar de página hay un fundido suave. Quien tenga activado "reducir movimiento" en su sistema ve la web sin animaciones.

## El estilo

La idea es una web moderna por dentro y retro por fuera, como los Vespinos de los 60 y 70 que restaura el club.

Los colores son el verde y el morado del club, un blanco roto de fondo, un negro apagado para el texto y un verde claro, como de faro, para los detalles. Las letras son siempre retro: Shrikhand para los titulares, Alfa Slab One para números, etiquetas y placas, y Zilla Slab para el texto. Las fuentes están instaladas en el proyecto y no se cargan desde Google.

Los botones imitan rótulos esmaltados, con borde grueso, un poco de brillo y una sombra morada desplazada. Al pasar el ratón se levantan y asoma una flecha, y al pulsarlos se hunden.

Todo lo que se repite está definido una sola vez al principio de `src/styles.css`, en `:root`: los colores, las tres fuentes, tres radios para las esquinas (8, 14 y 20 px), el borde de placa, las sombras de las tarjetas y el espaciado de letras de etiquetas, botones y titulares. Si cambias un valor ahí, cambia en toda la web.

Las reglas de diseño están en [DESIGN.md](DESIGN.md), y conviene leerlas antes de tocar la interfaz. Un test (`src/app/estilos.spec.ts`) falla si alguien usa una letra que no sea una de las tres. Para quién es la web y qué se busca con ella está en [PRODUCT.md](PRODUCT.md).

## Ponerla en marcha

Hace falta [Node.js](https://nodejs.org) con npm.

```
npm install        # solo la primera vez
npm start          # servidor local en http://localhost:4200
```

Mientras `npm start` esté en marcha, cada cambio que guardes aparece solo en el navegador.

```
npm test -- --watch=false    # pasa los tests una vez
npm run build                # compila la web en dist/
npm run build:pages          # compila para GitHub Pages
```

## Cambiar el contenido

Los textos y las fotos no están mezclados con el código. Viven en `src/app/datos/`, en archivos JSON que se pueden editar sin saber programar: abres el archivo, cambias el texto entre comillas y guardas. Lo único delicado son las comas entre entradas. Si falta o sobra una, la web no compila, y el error dice en qué línea está.

| Archivo | Qué contiene |
|---|---|
| `club.json` | Nombre, lema, descripción, sede, Instagram, cifras, "Qué hacemos", los pasos de la restauración y las frases de la cinta |
| `quedadas.json` | Una entrada por quedada |
| `blog.json` | Los artículos del blog |
| `galeria.json` | Las fotos de la galería, con su tamaño, pie y créditos |
| `historia.json` | Los años de la historia del Vespino que salen en la portada |
| `recortes.json` | Los Vespinos sin fondo del carrusel de la portada |
| `patrocinadores.json` | Los patrocinadores |

### Añadir una quedada

Copia una entrada de `quedadas.json`, pégala debajo (separada con una coma) y cambia los datos:

```json
{
  "slug": "ruta-de-primavera",
  "titulo": "Ruta de primavera",
  "fecha": "2027-03-14",
  "lugar": "Por confirmar",
  "resumen": "Ruta en grupo con parada para comer.",
  "texto": ["Primer párrafo.", "Segundo párrafo."],
  "foto": "img/vespinos/vespino-04.jpg",
  "provisional": false
}
```

El `slug` es el final de la dirección (`/quedadas/ruta-de-primavera`), en minúsculas y con guiones. La fecha va como `año-mes-día`. Cuando pasa la fecha, la quedada deja de salir como próxima sin que tengas que tocar nada.

### Escribir un artículo del blog

Se hace igual que una quedada, pero en `blog.json`:

```json
{
  "slug": "ruta-solidaria-de-navidad",
  "titulo": "Así fue la ruta solidaria de Navidad",
  "fecha": "2026-12-20",
  "resumen": "Una frase que se lee en la tarjeta del blog.",
  "texto": ["Primer párrafo.", "Segundo párrafo."],
  "foto": "img/vespinos/vespino-06.jpg"
}
```

El blog ordena y agrupa los artículos por mes a partir de la `fecha`, así que da igual en qué orden estén en el archivo. La `foto` es opcional, pero si la pones tiene que estar también en `galeria.json`. Los artículos con `"provisional": true` llevan la etiqueta "Ejemplo".

### Añadir fotos

1. Copia las fotos a `public/img/`, mejor en JPG o WebP y sin pasar de unos 1600 píxeles de ancho.
2. Añade una entrada en `galeria.json` con la ruta, el ancho y el alto en píxeles y un pie de foto.

El ancho y el alto tienen que ser los reales. Con ellos el navegador reserva el hueco de cada foto y la página no da saltos mientras cargan.

Las seis fotos del álbum de la portada se eligen en `src/app/paginas/inicio.ts`, en la lista `album`, y tienen que estar también en `galeria.json`.

### Cambiar los Vespinos de la portada

El carrusel usa fotos recortadas, sin fondo, en WebP transparente, guardadas en `public/img/recortes/`. Cada una tiene su entrada en `recortes.json` con su tamaño, su nombre y, en `fondo`, la foto original, que es la que se ve difuminada detrás. Puedes poner tantos Vespinos como quieras, porque el círculo se reparte solo.

## Contenido de ejemplo

Todavía faltan cosas reales del club. Mientras llegan, la web usa material de relleno marcado como tal, para que nadie lo tome por información verdadera.

El logo de la cabecera es provisional: un rótulo dibujado en SVG dentro de `src/app/app.html`, con "Vespinos" y una placa de "DE MÁLAGA". El logo oficial ya está en `public/img/logo/`, pero aún no se usa.

Las fotos de `public/img/vespinos/` y `public/img/recortes/` son fotos reales de Vespinos con licencia libre, sacadas de Wikimedia Commons. Sus autores y licencias están en `galeria.json` y `recortes.json`, y la web los muestra, como piden esas licencias. A los recortes se les ha quitado el fondo, así que son fotos modificadas, y la web también lo dice. Cuando lleguen las fotos del club, basta con cambiar las rutas y borrar los créditos de las fotos sustituidas.

Las quedadas, artículos y patrocinadores de ejemplo llevan la etiqueta "ejemplo". En quedadas y blog desaparece al quitar `"provisional": true`. En galería, patrocinadores y únete hay que borrar a mano el `<p class="etiqueta">` del archivo correspondiente en `src/app/paginas/`.

Lo que sí es real sale de la noticia de El Español del 7 de octubre de 2025 y del listado del Ayuntamiento de Málaga: la sede, los unos 150 Vespinos y la inauguración de octubre de 2025. Los datos de la historia del Vespino vienen de Wikipedia.

Quedan por decidir el grupo de Facebook, el horario de la sede y la cuota de socio.

## Publicar

La web se publica sola. Cada vez que llega un cambio a la rama `main`, GitHub Actions pasa los tests, compila la web y la sube a GitHub Pages, y en un par de minutos está en https://itsjulii23.github.io/vespinos-malaga/. Si un test falla, no se publica nada y la versión anterior sigue en línea. El flujo está en `.github/workflows/pages.yml`, y en el repositorio solo hay que configurarlo una vez: Settings → Pages → Source = GitHub Actions.

`build:pages` compila con la base `/vespinos-malaga/`, porque la web vive en una subcarpeta de GitHub Pages. También copia `index.html` como `404.html`, para que al recargar una página interior no salga un error.

## Estructura

```
src/
  app/
    paginas/      una página o pieza por archivo (inicio, blog, carrusel, historia…)
    datos/        los JSON de contenido y el código que los lee
    app.html      cabecera, logo, menú y pie
  styles.css      colores, letras, tarjetas y estilos de toda la web
public/img/       fotos, recortes y logo
scripts/          el 404 para GitHub Pages
```

## El club

Instagram: [@vespinos_de_malaga](https://www.instagram.com/vespinos_de_malaga/)
Sede: calle Shanti Andía, 13, local 2, 29006 Málaga
