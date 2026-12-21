<!-- nav:start -->

[English](../../../guide/05-keep-pull-requests-small.md) · [Português](../../pt-BR/guide/05-keep-pull-requests-small.md) · **Español** · [日本語](../../ja/guide/05-keep-pull-requests-small.md) · [简体中文](../../zh-CN/guide/05-keep-pull-requests-small.md)

<!-- nav:end -->

# ¿Qué tamaño debe tener un pull request?

<!-- art:start -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../../assets/art/chapter-05-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="../../../assets/art/chapter-05-light.svg">
  <img src="../../../assets/art/chapter-05-light.svg" alt="Un bloque grande dividido en piezas pequeñas, con una de ellas avanzando" width="100%">
</picture>

<!-- art:end -->

Un pull request debe contener un solo cambio que se pueda entender de una sentada. En los 268 pull requests aceptados que contamos aquí, el tamaño mediano es de 21 líneas cambiadas en 2 archivos, tests incluidos, y 214 de ellos cambiaron 50 líneas o menos.

Pequeño no es una regla sobre números. Significa una sola idea.

## Un pull request, un motivo

Intenta describir el cambio en una frase sin usar la palabra "y".

- "Ordenar los breakpoints decimales como números." Bien.
- "Ordenar los breakpoints decimales como números y renombrar las funciones y actualizar el linter." Son tres pull requests.

Cuando encuentres un segundo problema por el camino, apúntalo y déjalo en paz. Menciónalo en la descripción si importa. El autor de [un arreglo de documentación en papers-we-love](../case-studies.md#papers-links) enumeró dos enlaces rotos que se quedaron fuera, y la revisión estuvo de acuerdo en que podían ir en otro cambio.

## Quita lo que no pertenece al cambio

Lee tu propio diff antes que nadie:

```bash
git diff upstream/main --stat
git diff upstream/main
```

Busca:

- archivos que tu editor reformateó
- un archivo de lock que cambió sin una dependencia nueva
- prints de depuración y código comentado
- variables renombradas que ya estaban bien

Para devolver un archivo a su estado original:

```bash
git restore --source upstream/main -- package-lock.json
```

**Antes:** 14 archivos, 380 líneas, y el arreglo está en algún lugar de `utils.ts`.

**Después:** 2 archivos, 21 líneas. Una línea de arreglo, el resto es el test.

## Cuando el cambio tiene que ser grande

Algunas funciones necesitan cientos de líneas. Dos funciones aceptadas en `vscode-languageserver-node` añadieron [564](../case-studies.md#lsp-async-options) y [675](../case-studies.md#lsp-message-hooks) líneas, en su mayoría tests. Lo que permitió revisarlas:

- una issue abierta donde la idea ya se había discutido
- el comportamiento existente intacto cuando la función no se usa
- una descripción con una sección de diseño, no solo una lista de archivos
- tests para cada promesa hecha en esa sección

Si puedes dividirlo, hazlo: primero el refactor que no cambia nada, después el comportamiento. Di en el primero que viene un segundo.

## Commits: ordenados, pero sin sufrir

Mira cómo hace el merge el proyecto. Si usa squash, tu historial de commits no sobrevive y solo importan el título y la descripción. Si conserva los commits, dale a cada uno un mensaje claro.

Cuando empieza la revisión, es mejor añadir commits que reescribir el historial. Así quien revisa ve qué cambió desde la última lectura. Haz squash solo si el proyecto lo pide.

Siguiente paso: [escribir la descripción](06-write-a-pull-request-description.md).

> Cada línea que no cambias es una línea que nadie tiene que revisar.

<!-- next:start -->

Anterior: [Un test que falla antes](04-write-a-failing-test-first.md) · Siguiente: [Escribir el pull request](06-write-a-pull-request-description.md)

<!-- next:end -->
