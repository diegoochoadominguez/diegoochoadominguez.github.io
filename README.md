# Web personal de Diego Ochoa Domínguez

Una sola página, bilingüe (español e inglés), sin frameworks ni dependencias:
HTML, CSS y un poco de JavaScript. Se publica gratis en GitHub Pages, en
<https://diegoochoadominguez.github.io/>.

```
index.html              La página entera (estructura y textos en español)
assets/styles.css       Todos los estilos
assets/script.js        Selector de idioma y todos los textos en ES y EN
assets/diego.jpg        Foto de la portada (recorte cuadrado, 760 × 760)
assets/CV_Diego_Ochoa_ES.pdf  CV de una página en español
assets/CV_Diego_Ochoa_EN.pdf  CV de una página en inglés
```

## Verla en el ordenador antes de publicar

Abrir `index.html` con doble clic funciona para casi todo. Para que funcione
igual que en internet, desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

y abrir <http://localhost:8000>.

## Publicarla en GitHub Pages

GitHub Pages publica la rama `main` (carpeta `/ (root)`); se configura en el
repositorio → **Settings** → **Pages**. Cada vez que se sube un cambio a `main`
(con **Push origin** en GitHub Desktop), la web se actualiza sola en uno o dos
minutos.

El repositorio se llama `diegoochoadominguez.github.io` para que la dirección
de la web no lleve nada detrás. Si se renombrara, la web pasaría a
`diegoochoadominguez.github.io/nuevo-nombre/`.

### Si cambia la dirección de la web

En `index.html`, arriba del todo, hay tres sitios con la dirección:
`<link rel="canonical">`, `og:url` y `og:image`. Cámbialos por la nueva para
que el enlace siga viéndose bien al compartirlo en LinkedIn o WhatsApp.

## Cambiar los textos

Todos los textos están en `assets/script.js`, en el objeto `TEXTOS`: primero
el bloque `es:` y después el bloque `en:`. Cada frase tiene una clave, y la
misma clave existe en los dos idiomas:

```js
"hero.lede": "Soy biólogo y tengo el máster en Agricultural Biosciences de la TUM...",
```

Busca la frase, cámbiala **en los dos idiomas** y guarda. Dentro del texto se
puede usar HTML, sobre todo `<i>cursiva</i>` para los nombres de especies y
genes (por ejemplo `<i>Aspergillus niger</i>`).

El español también está escrito dentro de `index.html`, que es lo que ve
alguien si el JavaScript no carga. Si cambias una frase en español, cámbiala
en los dos archivos.

### Añadir un proyecto nuevo

En `index.html`, copia un bloque `<article class="card">` entero, pégalo donde
quieras que salga y cambia las claves `data-i18n` por unas nuevas
(`work.loquesea.title`, `work.loquesea.meta`, `work.loquesea.p1`,
`work.loquesea.p2`). Luego añade esas mismas claves a `TEXTOS` en los dos
idiomas. Cada proyecto lleva un título, una línea con el tipo de trabajo,
el grupo, con quién, las fechas y la nota, y uno o dos párrafos.

## Cambiar la foto

Sustituye `assets/diego.jpg` por otra imagen **cuadrada**. Si la nueva foto no
lo es, se puede recortar con esto (hace falta Python y Pillow):

```bash
python -c "from PIL import Image; im=Image.open('foto.jpg'); im.crop((240,120,1140,1020)).resize((760,760)).save('assets/diego.jpg', quality=86, optimize=True)"
```

Los cuatro números de `crop` son izquierda, arriba, derecha y abajo, en píxeles.

## Cambiar el CV

Sustituye los dos PDF de `assets/` manteniendo los nombres
(`CV_Diego_Ochoa_ES.pdf` y `CV_Diego_Ochoa_EN.pdf`). El botón «Descargar CV»
sirve el español o el inglés según el idioma en que esté la página.

## Un par de criterios que conviene mantener

- En la web solo hay datos de contacto profesionales: correo, LinkedIn y
  ORCID. **No** está el teléfono ni la fecha de nacimiento, y tampoco los
  correos de los supervisores que figuran como referencias en el CV completo.
- Todo lo que aparece está contrastado con certificados, expedientes y
  trabajos. No conviene añadir nada que Diego no pueda defender en una
  entrevista.
- El máster y el grado van solo con el año de fin (2025 y 2020).
- Los textos están escritos en primera persona, con frases normales: sin
  negritas para destacar cifras, sin rayas (—) y sin frases de efecto. Mejor
  un dato concreto que un adjetivo.
