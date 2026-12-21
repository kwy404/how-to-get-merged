<!-- nav:start -->

[English](../../README.md) · [Português](../pt-BR/README.md) · **Español** · [日本語](../ja/README.md) · [简体中文](../zh-CN/README.md)

<!-- nav:end -->

# Cómo lograr que acepten tu pull request

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/banner-light.svg">
  <img src="../../assets/art/banner-light.svg" alt="Una rama sale de la línea principal, pasa cuatro comprobaciones y vuelve a unirse con un brillo" width="100%">
</picture>

**Una guía práctica sobre cómo lograr que acepten tu pull request en open source, hecha a partir de 268 pull requests aceptados en 121 repositorios públicos. Sin teoría: comandos, ejemplos de antes y después, y lo que las revisiones pidieron de verdad.**

Recuento del 2026-12-21 con la API de búsqueda de GitHub. [Ver todos](https://github.com/search?q=author%3Akwy404+is%3Apr+is%3Amerged+is%3Apublic+-user%3Akwy404+-user%3Apedrogbraz+-user%3AZeromeia22+-user%3Ahadouken-gamecenter&type=pullrequests).

## Tu primer merge en 7 pasos

1. **[Elige un proyecto que ya usas](guide/01-choose-an-open-source-project.md).** Sabes lo que debería hacer y notas cuando no lo hace.
2. **[Encuentra un problema que puedas demostrar](guide/02-find-issues-to-work-on.md).** Un resultado incorrecto, un enlace roto, una opción documentada que se ignora.
3. **[Reprodúcelo en la rama principal](guide/03-reproduce-a-bug.md).** La entrada más pequeña, la salida exacta y lo que esperabas.
4. **[Escribe un test que falle](guide/04-write-a-failing-test-first.md).** Rojo antes del arreglo, verde después.
5. **[Cambia lo mínimo posible](guide/05-keep-pull-requests-small.md).** Una sola idea. Aquí la mediana es de 21 líneas, tests incluidos.
6. **[Explícalo a alguien que tiene cinco minutos](guide/06-write-a-pull-request-description.md).** Problema, causa, cambio, prueba.
7. **[Responde a la revisión y quédate hasta el merge](guide/07-respond-to-code-review.md).** Contesta cada comentario y haz push antes de decir que está listo.

Si te sirve, [dale una estrella al repositorio](https://github.com/kwy404/how-to-get-merged) para que otras personas lo encuentren.

## El camino de la idea al merge

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../assets/art/map-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../assets/art/map-light.svg">
  <img src="../../assets/art/map-light.svg" alt="Mapa del camino: encontrar, reproducir, probar, cambiar, describir, revisar y hacer el merge, dibujado como una línea con siete paradas" width="100%">
</picture>

## Índice

|  | Capítulo | La pregunta que responde |
| --- | --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-01-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-01-light.svg"><img src="../../assets/art/icon-01-light.svg" alt="" width="28" height="28"></picture> | [Elegir un proyecto](guide/01-choose-an-open-source-project.md) | Cómo elegir un proyecto open source para contribuir |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-02-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-02-light.svg"><img src="../../assets/art/icon-02-light.svg" alt="" width="28" height="28"></picture> | [Encontrar trabajo real](guide/02-find-issues-to-work-on.md) | Cómo encontrar issues para contribuir |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-03-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-03-light.svg"><img src="../../assets/art/icon-03-light.svg" alt="" width="28" height="28"></picture> | [Reproducir el problema](guide/03-reproduce-a-bug.md) | Cómo reproducir un bug, paso a paso |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-04-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-04-light.svg"><img src="../../assets/art/icon-04-light.svg" alt="" width="28" height="28"></picture> | [Un test que falla antes](guide/04-write-a-failing-test-first.md) | Cómo escribir primero un test que falla |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-05-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-05-light.svg"><img src="../../assets/art/icon-05-light.svg" alt="" width="28" height="28"></picture> | [Mantenerlo pequeño](guide/05-keep-pull-requests-small.md) | ¿Qué tamaño debe tener un pull request? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-06-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-06-light.svg"><img src="../../assets/art/icon-06-light.svg" alt="" width="28" height="28"></picture> | [Escribir el pull request](guide/06-write-a-pull-request-description.md) | Cómo escribir la descripción de un pull request |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-07-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-07-light.svg"><img src="../../assets/art/icon-07-light.svg" alt="" width="28" height="28"></picture> | [Responder a la revisión](guide/07-respond-to-code-review.md) | Cómo responder a los comentarios de code review |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-08-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-08-light.svg"><img src="../../assets/art/icon-08-light.svg" alt="" width="28" height="28"></picture> | [Lidiar con el CI](guide/08-fix-failing-ci-checks.md) | ¿Por qué falla el CI de mi pull request? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-09-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-09-light.svg"><img src="../../assets/art/icon-09-light.svg" alt="" width="28" height="28"></picture> | [Parado o rechazado](guide/09-why-was-my-pull-request-rejected.md) | ¿Por qué rechazaron mi pull request? |
| <picture><source media="(prefers-color-scheme: dark)" srcset="../../assets/art/icon-10-dark.svg"><source media="(prefers-color-scheme: light)" srcset="../../assets/art/icon-10-light.svg"><img src="../../assets/art/icon-10-light.svg" alt="" width="28" height="28"></picture> | [Construir reputación](guide/10-build-an-open-source-reputation.md) | Cómo construir reputación en open source |

### Para llevar

- [Casos de estudio](case-studies.md): 18 ejemplos de pull requests aceptados: arreglos, funciones, docs, tests, tipos y rendimiento, con la prueba y la lección.
- [Checklist](checklist.md): Una checklist de pull request en una página: antes del código, el cambio, la prueba, la descripción y qué hacer después de abrirlo.
- [Plantillas](templates.md): Plantillas listas para copiar: descripción de pull request, cambio en docs, función nueva, pedir una issue y responder a la revisión.
- [Glosario](glossary.md): Qué significan LGTM, nit, PTAL, squash, rebase, CLA y otras palabras de los pull requests y el code review, en una línea cada una.
- [Qué no hacer](what-not-to-do.md): Qué no hacer en open source: demasiados pull requests a la vez, ruido, caza de erratas, menciones insistentes y duplicados.
- [Usar IA](using-ai.md): Cuándo se aceptan los pull requests hechos con ayuda de IA, cómo avisar y qué comprobar antes de enviar una línea generada.
- [Primeros merges](first-merges.md): Haz tu primera contribución open source con un reto de siete pasos y luego añade tu primer merge a la lista de la comunidad.
- [Contribuir](CONTRIBUTING.md): Cómo corregir, traducir o ampliar esta guía sobre pull requests: dónde están los archivos, las reglas y los scripts que hay que ejecutar.

## Pull requests aceptados por tipo

| Tipo | Aceptados | Ejemplo |
| --- | --- | --- |
| `fix` | 254 | [Ordenar breakpoints con decimales en Tailwind CSS](case-studies.md#tailwind-decimals) |
| `feat` | 7 | [Una opción nueva para una regla de lint de Vue](case-studies.md#vue-script-setup) |
| `docs` | 4 | [Siete enlaces rotos en papers-we-love](case-studies.md#papers-links) |
| `types` | 2 | [Una declaración de tipo que faltaba en NVIDIA stdexec](case-studies.md#stdexec-deduction) |
| `test` | 1 | [Tests que rompían el build en Valve](case-studies.md#fossilize-tests) |

El tipo es el prefijo usado en el título. Los títulos sin prefijo se clasificaron leyendo el cambio. En el recuento no aparece ninguna etiqueta perf, refactor o i18n, así que la guía explica cómo hacer esos tipos sin afirmar que tiene un ejemplo.

## Pull requests aceptados por proyecto

| Organización | Aceptados | Repositorios |
| --- | --- | --- |
| [google](https://github.com/google) | 40 | [budoux](https://github.com/google/budoux/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [bumble](https://github.com/google/bumble/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [comprehensive-rust](https://github.com/google/comprehensive-rust/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [mobly](https://github.com/google/mobly/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [model-viewer](https://github.com/google/model-viewer/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [sentencepiece](https://github.com/google/sentencepiece/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [wireit](https://github.com/google/wireit/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [web-infra-dev](https://github.com/web-infra-dev) | 25 | [midscene](https://github.com/web-infra-dev/midscene/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [modern.js](https://github.com/web-infra-dev/modern.js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rsbuild](https://github.com/web-infra-dev/rsbuild/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rsdoctor](https://github.com/web-infra-dev/rsdoctor/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rslib](https://github.com/web-infra-dev/rslib/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rspress](https://github.com/web-infra-dev/rspress/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rstest](https://github.com/web-infra-dev/rstest/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [microsoft](https://github.com/microsoft) | 18 | [debugpy](https://github.com/microsoft/debugpy/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [playwright-python](https://github.com/microsoft/playwright-python/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rushstack](https://github.com/microsoft/rushstack/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [typespec](https://github.com/microsoft/typespec/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-eslint](https://github.com/microsoft/vscode-eslint/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-js-debug](https://github.com/microsoft/vscode-js-debug/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-json-languageservice](https://github.com/microsoft/vscode-json-languageservice/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-languageserver-node](https://github.com/microsoft/vscode-languageserver-node/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vscode-python-environments](https://github.com/microsoft/vscode-python-environments/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [apple](https://github.com/apple) | 11 | [embedding-atlas](https://github.com/apple/embedding-atlas/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [pkl](https://github.com/apple/pkl/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [swift-collections](https://github.com/apple/swift-collections/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [mozilla](https://github.com/mozilla) | 11 | [pdf.js](https://github.com/mozilla/pdf.js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [pontoon](https://github.com/mozilla/pontoon/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [rhino](https://github.com/mozilla/rhino/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [react](https://github.com/react) | 8 | [metro](https://github.com/react/metro/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [yoga](https://github.com/react/yoga/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [uber](https://github.com/uber) | 8 | [h3](https://github.com/uber/h3/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [h3-js](https://github.com/uber/h3-js/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [h3-py](https://github.com/uber/h3-py/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [capitalone](https://github.com/capitalone) | 6 | [datacompy](https://github.com/capitalone/datacompy/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [dgadelha](https://github.com/dgadelha) | 6 | [Portugol-Webstudio](https://github.com/dgadelha/Portugol-Webstudio/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [github](https://github.com/github) | 6 | [gitignore](https://github.com/github/gitignore/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [markdown-toolbar-element](https://github.com/github/markdown-toolbar-element/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [relative-time-element](https://github.com/github/relative-time-element/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [meta](https://github.com/meta) | 6 | [hyperion](https://github.com/meta/hyperion/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [lexical](https://github.com/meta/lexical/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [prophet](https://github.com/meta/prophet/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [zstd](https://github.com/meta/zstd/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [aws](https://github.com/aws) | 5 | [aws-sdk-pandas](https://github.com/aws/aws-sdk-pandas/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [cloudflare](https://github.com/cloudflare) | 5 | [chanfana](https://github.com/cloudflare/chanfana/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [Netflix](https://github.com/Netflix) | 4 | [spectator-py](https://github.com/Netflix/spectator-py/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [nextlevelbuilder](https://github.com/nextlevelbuilder) | 4 | [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |
| [vuejs](https://github.com/vuejs) | 4 | [core](https://github.com/vuejs/core/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [eslint-plugin-vue](https://github.com/vuejs/eslint-plugin-vue/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [router](https://github.com/vuejs/router/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404), [vitepress](https://github.com/vuejs/vitepress/pulls?q=is%3Apr+is%3Amerged+author%3Akwy404) |

Organizaciones con cuatro o más. Las otras 64 están en el enlace de arriba.

## Preguntas frecuentes

### ¿Cómo consigo que acepten mi primer pull request?

Elige un proyecto que uses, encuentra un problema pequeño que puedas reproducir, añade un test que falle sin tu cambio y explica el problema y la causa en la descripción. Después, responde a la revisión. Los siete pasos de arriba son el camino completo.

### ¿Cuánto tarda en aceptarse un pull request?

Varía mucho. De los 268 pull requests aceptados que contamos aquí, 100 entraron en menos de un día, 186 en menos de una semana y 26 tardaron más de 30 días. Esperar dos semanas sin respuesta es normal.

### ¿Hace falta ser experto para contribuir a open source?

No. Tienes que demostrar una cosa cada vez. Muchos cambios de los casos de estudio tienen menos de 30 líneas, y tres de ellos solo tocan documentación.

### ¿Por qué nadie revisa mi pull request?

Casi siempre porque quienes mantienen el proyecto tienen una cola larga, no por tu código. Mantén las comprobaciones en verde, resuelve los conflictos y envía un comentario amable después de dos o tres semanas.

### ¿Puedo contribuir sin arreglar bugs?

Sí. La documentación, los tests, los tipos, las traducciones, las funciones ya discutidas y reproducir informes antiguos también cuentan. Los casos de estudio incluyen ejemplos de varios de ellos.

### ¿Esta guía garantiza que acepten mi pull request?

No. La decisión es de quienes mantienen el proyecto, y 37 pull requests del autor se cerraron sin merge. La guía elimina los motivos que dependen de ti.

## Contribuye

¿Encontraste un error o conseguiste tu primer merge? Lee [cómo contribuir](CONTRIBUTING.md) y añade tu línea a la [lista de primeros merges](first-merges.md). Es un primer pull request seguro.

## Licencia

Texto bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Úsalo, tradúcelo, enseña con él y enlaza la fuente.

<!-- next:start -->

Siguiente: [Elegir un proyecto](guide/01-choose-an-open-source-project.md)

<!-- next:end -->
