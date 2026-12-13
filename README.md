# Web personal de Diego Ochoa Domínguez

Una sola página, bilingüe (español e inglés), sin frameworks ni dependencias:
HTML, CSS y un poco de JavaScript. Se publica gratis en GitHub Pages.

```
index.html              La página entera (estructura y textos en español)
assets/styles.css       Todos los estilos
assets/script.js        Selector de idioma y todos los textos en ES y EN
assets/diego.jpg        Foto de la portada (recorte cuadrado, 760 × 760)
assets/foto-original.jpg  La foto sin recortar, por si hay que rehacer el recorte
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

1. En GitHub, entra en el repositorio → **Settings** → **Pages**.
2. En *Source*, elige **Deploy from a branch**.
3. Branch: `main`, carpeta `/ (root)`. Dale a **Save**.
4. Un par de minutos después la web está en la dirección que aparece ahí arriba.

Cada vez que hagas `git push` a `main`, la web se actualiza sola.

### Si cambia la dirección de la web

En `index.html`, arriba del todo, hay cuatro sitios con la dirección
(`<link rel="canonical">`, `og:url`, `og:image` y nada más). Cámbialas por la
nueva para que el enlace siga viéndose bien al compartirlo en LinkedIn o
WhatsApp.

## Cambiar los textos

Todos los textos están en `assets/script.js`, en el objeto `TEXTOS`: primero
el bloque `es:` y después el bloque `en:`. Cada frase tiene una clave, y la
misma clave existe en los dos idiomas:

```js
"hero.lede": "Biólogo y M.Sc. en Agricultural Biosciences por la TUM...",
```

Busca la frase, cámbiala **en los dos idiomas** y guarda. Dentro del texto se
puede usar HTML: `<b>negrita</b>` y `<i>cursiva</i>` (para los nombres de
especies, por ejemplo `<i>Aspergillus niger</i>`).

El español también está escrito dentro de `index.html`, que es lo que ve
alguien si el JavaScript no carga. Si cambias una frase en español, cámbiala
en los dos archivos.

### Añadir un proyecto nuevo

En `index.html`, copia un bloque `<article class="card">` entero, pégalo donde
quieras que salga y cambia las claves `data-i18n` por unas nuevas
(`work.loquesea.title`, `.meta`, `.problem`, `.r1`...). Luego añade esas
mismas claves a `TEXTOS` en los dos idiomas.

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
- Los resultados que aparecen en las tarjetas son los verificados: 8 cepas,
  el ensayo de días a 30–60 minutos, 216 parcelas, el triple mutante. No
  conviene añadir nada que Diego no pueda defender en una entrevista.
