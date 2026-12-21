<!-- nav:start -->

[English](../../checklist.md) · [Português](../pt-BR/checklist.md) · **Español** · [日本語](../ja/checklist.md) · [简体中文](../zh-CN/checklist.md)

<!-- nav:end -->

# Checklist de pull request

Usa esta checklist de una página antes de abrir un pull request. Si puedes marcar todas las líneas, quien revisa tiene lo que necesita para decir que sí. En la [versión web](https://kwy404.github.io/how-to-get-merged/es/checklist/) tu progreso se guarda en el navegador.

## Antes de escribir código

- [ ] Leí `CONTRIBUTING.md` y la plantilla de pull request
- [ ] Busqué el mismo cambio en pull requests e issues, abiertos y cerrados
- [ ] El problema sigue existiendo en la rama principal actual
- [ ] Hay una issue o un sí de alguien del proyecto, si lo exigen
- [ ] Los tests pasan en una copia limpia, o sé cuáles no pasan

## El cambio

- [ ] Hace una sola cosa, y puedo decirla en una frase
- [ ] Arregla la causa y no solo el síntoma
- [ ] El diff no tiene formato ajeno, archivo de lock ni líneas de depuración
- [ ] Puedo explicar cada línea

## La prueba

- [ ] Hay un test que falla sin el cambio y pasa con él
- [ ] Ejecuté los tests, el linter y la comprobación de tipos del proyecto
- [ ] En documentación, enlacé la fuente que demuestra el texto nuevo

## La descripción

- [ ] El título dice qué cambia, en el formato que usa el proyecto
- [ ] Explica el problema, la causa, el cambio y la prueba
- [ ] La issue está enlazada con `Fixes` o `Related to`
- [ ] Dice qué no probé o qué no cambié
- [ ] Seguí la política de IA del proyecto, si la tiene

## Después de abrirlo

- [ ] Esperé a que terminaran las comprobaciones y leí el primer error si alguna falló
- [ ] Tengo tiempo para responder a la revisión esta semana

Cada bloque tiene un capítulo detrás: [encontrar trabajo](guide/02-find-issues-to-work-on.md), [cambios pequeños](guide/05-keep-pull-requests-small.md), [tests que fallan](guide/04-write-a-failing-test-first.md), [descripciones](guide/06-write-a-pull-request-description.md) y [CI](guide/08-fix-failing-ci-checks.md).

> Si tienes que saltarte una línea, di cuál en la descripción.

<!-- next:start -->

Anterior: [Casos de estudio](case-studies.md) · Siguiente: [Plantillas](templates.md)

<!-- next:end -->
