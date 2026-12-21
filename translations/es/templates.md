<!-- nav:start -->

[English](../../templates.md) · [Português](../pt-BR/templates.md) · **Español** · [日本語](../ja/templates.md) · [简体中文](../zh-CN/templates.md)

<!-- nav:end -->

# Plantilla de pull request y mensajes para copiar

Copia la plantilla de abajo en tu pull request y sustituye cada línea. Si el proyecto tiene la suya, usa esa y toma de aquí solo las ideas. Los textos están en inglés porque es el idioma de la mayoría de los proyectos, y el sentido de cada uno se explica en español.

## Plantilla de descripción de pull request

```markdown
## Problem

<Qué ocurre, en una frase.>

<La entrada más pequeña, la salida real, la salida esperada.>

## Cause

`<function>` in `<file>` does <X>, so <Y>.

## Change

<Qué cambiaste, en dos o tres frases.>
<Qué dejaste fuera a propósito, y por qué.>

## How I checked it

- Added `<nombre del test>`. It fails without the change and passes with it.
- Ran `<comando>`: <resultado>.
- Not tested: <qué, y por qué>.

Fixes #<issue>
```

La idea detrás de cada parte está en [cómo escribir la descripción de un pull request](guide/06-write-a-pull-request-description.md).

## Descripción para un cambio de documentación

```markdown
<Página> says <frase antigua>, but <fuente> shows <frase correcta>.

Source: <enlace al código, a la especificación o al esquema de la API>

I checked <qué abriste o ejecutaste>. No other text was changed.
```

## Descripción para una función nueva

```markdown
Closes #<issue>

## What users can do now

<Una frase y un ejemplo corto.>

## Design

- Default behavior: unchanged, because <motivo>.
- <Decisión>, because <motivo>.
- Not included: <qué>, because <motivo>.

## Tests and docs

<Qué está cubierto y dónde está documentado.>
```

## Pedir trabajar en una issue

```text
I can reproduce this on main at <commit>. The cause seems to be
<function> in <file>. My plan is to <change> and add a test for
<case>. Does that direction work for you?
```

Dice que lo reproduces en main, dónde parece estar la causa, cuál es tu plan con el test, y pregunta si esa dirección les sirve.

## Un recordatorio amable

```text
This is rebased on main and the checks are green. Is there anything
else you need from me before it can be reviewed?
```

Dice que el rebase está hecho y todo está en verde, y pregunta si falta algo para la revisión. Envíalo una vez, después de dos o tres semanas.

## Responder a un comentario de la revisión

```text
Done in <commit>: <what changed>. Added a test for <case>, it fails
without the change.
```

Hecho en tal commit, con lo que cambió y un test que falla sin el cambio.

```text
I kept <X> because <evidence or link>. If you prefer <Y> I can change
it. Which one do you want?
```

Mantuve X por tal evidencia. Si prefieren Y, lo cambio. ¿Cuál quieren?

## Cerrar tu propio pull request

```text
Closing this, since #<number> fixed the same problem. I checked that
my test passes on main. Thanks!
```

Lo cierras porque otro pull request arregló el mismo problema, y comprobaste que tu test pasa en main.

Antes de pulsar el botón, repasa la [checklist](checklist.md).

> Una plantilla ahorra teclear. No ahorra pensar.

<!-- next:start -->

Anterior: [Checklist](checklist.md) · Siguiente: [Glosario](glossary.md)

<!-- next:end -->
